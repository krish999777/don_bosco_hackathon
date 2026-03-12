# Unified Digital Ecosystem Platform

This project solves the issue of fragmented digital systems by providing a Unified Digital Ecosystem where individuals can securely store verified records and share them with institutions through a consent-based mechanism.

## Features
- **Role-Based Access Control:** Separate dashboards for Standard Users and Employers.
- **Document Management:** Users can upload, view, and safely store their documents (Education, Identity, Healthcare, Finance).
- **Institution Requests:** Employers can search for candidates and send requests for specific mandatory and optional records.
- **Consent Center:** Users have full control over what data is shared, approving or denying requests dynamically.
- **Premium UI:** Designed with modern aesthetics using Tailwind CSS v4, Lucide React icons, and a responsive layout.

## Tech Stack
- **Frontend:** React.js + Vite, Tailwind CSS v4, React Router
- **Backend:** Node.js, Express.js, JWT Authentication, Multer for file uploads
- **Database:** MongoDB (Mongoose)

## How to Run the Project Local
Make sure you have MongoDB running locally on port 27017 natively or via Docker.

### 1. Start the Backend Server
```bash
cd server
npm install
npm run dev
```
*(The backend runs on http://localhost:5001)*

### 2. Start the Frontend Application
Open a new terminal window:
```bash
cd client
npm install
npm run dev
```
*(The frontend runs on http://localhost:5173)*

## Demo Flow
1. Go to the app and select "Sign Up". Register as a **Standard User**.
2. Upload a sample document from the User Dashboard.
3. Sign out. Register a new account as an **Employer**.
4. In the Employer Dashboard, go to **Search Candidates**, type the User's name, and click **Request Documents**. Select the required documents and hit Send.
5. Sign out and log back in as the **User**.
6. Navigate to the **Consent Center**. Review the pending request from the Employer and click **Review & Approve**.
7. Log back in as the **Employer**. View your approved requests and click **View Docs**.

Enjoy the system!
