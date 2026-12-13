CareerTrack - Job & Internship Application Tracker

1.  Project Description
CareerTrack is a MERN stack web application designed to help job seekers manage and track their job and internship applications in one place.
Users can create an account, log in securely, add and manage applications, monitor application progress, and view dashboard statistics.

2. Features and Functionality 
   - User Authentication: Secure registration and login using JWT and bcrypt password hashing.
   - Application Management: Add, view, edit, and delete job or internship applications.
   - Dashboard: View application statistics and progress
   - Search and Filter: Find applications based on relevant details and status.
   - Data Visualization: Display application insights through charts.
   - CSV Export: Export application records.
   - Profile Management: Manage profile information and profile photo.
   - Resume Management: Upload, view, download, and delete a resume.
   - Forgot password: Request a password reset through email.
   - Reset Password: Reset the password using a secure, time-limited reset link.
   - User-Specific Data: Each user can access their own application records.

3. Technologies Used
Frontend
 - React.js
 - HTML
 - CSS
 - JavaScript
 - Vite
 - React Router
 - Recharts
 - Axios
 - Lucide React

Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token(JWT)
- bcryptjs
- Nodemailer
- dotenv

Development Tools
- Visual Studio Code
- Git and GitHub
- MongoDB Compass
- CodeZero (AI-assisted development)

4. Application Architecture
   CareerTrack follows a client-server architecture.
             CareerTrack
                  |
       +----------+----------+
       |                     |
   Frontend               Backend
    React                 Node.js
       |                  Express.js
       |                     |
       +------ REST APIs ----+
                             |
                         MongoDB
                             |
                    User & Application
                         Collections

Additional Integration:
- JWT authentication
- Nodemailer for password reset emails
- Recharts for dashboard visualization

Application Flow
1.  Users register or log in through the React frontend.
2.	The frontend sends requests to the Express backend.
3.	The backend validates authentication using JWT.
4.	MongoDB stores user and application information.
5.	The frontend displays the retrieved data.
6.	Nodemailer sends password reset emails when requested.

5.  Setup and Installation
-- Install prerequisites
Install the following software:
•	Node.js and npm: https://nodejs.org/
•	MongoDB Community Server: https://www.mongodb.com/try/download/community
•	MongoDB Compass: https://www.mongodb.com/products/tools/compass
•	Git: https://git-scm.com/downloads
•	Visual Studio Code: https://code.visualstudio.com/

verify the installations:
node -v
npm -v
git --version

-- Clone the GitHub Repository
Open a terminal and execute:
git clone https://github.com/bhavikakadem/CareerTrack.git
Navigate into the project folder:
cd CareerTrack

-- Install Backend Dependencies
Navigate to the server directory:
cd server
Initialize npm only if the server does not already contain a package.json file:
npm init -y
Install the required backend packages:
npm install express mongoose cors dotenv bcryptjs jsonwebtoken nodemailer
Install development dependencies if using nodemon:
npm install --save-dev nodemon

-- Configure Backend Environment Variables
Create a .env file inside the server folder.
Add the following configuration:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CareerTrack
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
Replace the sample values with your own credentials.
Make sure MongoDB is running before starting the backend.

-- Install Frontend Dependencies
Open another terminal from the project root:
cd client
Install the frontend dependencies:
npm install
The frontend dependencies are managed through the existing client/package.json.

-- Start the Backend Server
Open a terminal:
cd server
npm start
If the project uses nodemon, start it using the development script configured in server/package.json, for example:
npm run dev
The backend runs at:
http://localhost:5000

-- Start the Frontend Application
Open another terminal:
cd client
npm run dev
The Vite development server will display a local URL, usually:
http://localhost:5173
Open this URL in your browser to access CareerTrack


6. Running the Application
Make sure the following services are running:
-- MongoDB database.
-- Node.js backend server.
-- React frontend development server.
The application can now be accessed through:
•	Frontend: http://localhost:5173
•	Backend: http://localhost:5000

7. Screenshots
   The Project screenshots are added in the screeshots file. It consits of pages like
   - Login Page
   - Registration Page
   - Dashboard
   - Profile Page
   - Forgot Password Page
   - Reset Password Page
     
8. AI Development Experience – CodeZero
CodeZero was explored as an AI-assisted development tool during the development of CareerTrack.
It was used to support the development workflow, understand project code, and investigate potential improvements.
The following section should document the specific tasks actually completed using CodeZero.

9. CodeZero Tasks
   - Authentication Code Review: Authentication Code Understanding: Used Code0 to understand and review the registration and login implementation. I independently      checked the authentication flow by testing user registration and login.
   - API Review: Used Code0 to investigate Express.js API routes and understand how frontend requests interact with backend endpoints. I verified the API               functionality by running the application and checking the responses.
   - Bug Investigation: Used Code0 to investigate a development issue and explore possible solutions. I tested the relevant functionality after making changes to       check whether the issue was resolved.
     
Outcome: Code0 helped me understand parts of the codebase, investigate API-related issues and improve my debugging approach. I independently tested the application's major workflows.

10. Future Enhancements
-	Job application reminder notifications.
-	Advanced analytics and reporting.
-	Improved application tracking and filtering.
-	Deployment for public access.

Author
Developed as a personal MERN Stack project.
Project Name: CareerTrack
GitHub: https://github.com/bhavikakadem/CareerTrack

