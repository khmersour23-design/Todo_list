# Deploy Guide (AWS) and Submit

Do these in order. API first, then frontend (the frontend needs the API URL).

## Step 0. MongoDB Atlas (database)

1. In Atlas, go to **Database Access** and create a user (username + password).
2. Go to **Network Access** and **Add IP Address** with `0.0.0.0/0` (allow from anywhere). AWS servers have changing IPs, so this is needed for the homework.
3. Click **Connect > Drivers** and copy the connection string. Put your password in, and add the database name `todolist`:
   `mongodb+srv://USER:PASSWORD@YOUR-CLUSTER.mongodb.net/todolist?retryWrites=true&w=majority`
4. Put it in `backend/.env` as `MONGODB_URI=...` and test locally:
   ```
   cd backend
   npm install
   npm run dev
   ```
   You should see `MongoDB connected successfully!`.
   Special characters in the password (like `@` or `#`) must be URL-encoded (`@` becomes `%40`).

## Step 1. Deploy the API on AWS (Elastic Beanstalk)

1. Zip the **contents** of the `backend` folder (so `package.json` and `server.js` are at the top of the zip).
   Do **not** include `node_modules` or `.env`.
2. AWS Console > **Elastic Beanstalk** > **Create application**.
   - Platform: **Node.js** (recommended version)
   - Application code: **Upload your code** and choose the zip
   - Preset: **Single instance** (free-tier friendly)
3. After it is created, open **Configuration > Updates, monitoring, and logging > Environment properties** and add:
   - `MONGODB_URI` = your Atlas connection string
   - (Do not set `PORT`, Beanstalk sets it.)
4. Wait until health is green. Open the environment URL. You should see:
   `{"message":"Todo API is running"}`
5. Test: `YOUR-API-URL/api/todos` should return `[]`.

> Note: Elastic Beanstalk gives an `http://` URL. If your frontend is on `https://` the browser blocks it (mixed content). Use the S3 website URL in step 2 (it is `http://`), which works with an `http://` API.

## Step 2. Deploy the frontend on AWS (S3 static website)

1. Open `Frontend/config.js` and set:
   ```js
   const PRODUCTION_API_BASE = "http://YOUR-API-URL";   // no trailing slash
   ```
2. AWS Console > **S3** > **Create bucket**. Give it a unique name. Under *Block Public Access*, **untick** "Block all public access" and confirm.
3. Upload `index.html`, `style.css`, `script.js`, `config.js`.
4. **Properties** tab > **Static website hosting** > Enable. Index document: `index.html`.
5. **Permissions** tab > **Bucket policy**, paste (replace `YOUR-BUCKET-NAME`):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Sid": "PublicRead",
       "Effect": "Allow",
       "Principal": "*",
       "Action": "s3:GetObject",
       "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
     }]
   }
   ```
6. Open the **Bucket website endpoint** (Properties > Static website hosting). Add, complete, and delete a task to test.

## Step 3. Submit

1. Create a GitHub repo and push (the `.gitignore` already hides `node_modules` and `.env`):
   ```
   git init
   git add .
   git commit -m "Todo list homework 2"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
2. Put the two deployed links in `README.md` (Deployment section).
3. Submit:
   - GitHub repository link
   - Deployed API link
   - Deployed frontend link
