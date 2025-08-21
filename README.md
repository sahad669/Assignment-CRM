📌 Assignment CRM (Node.js + Express + MongoDB)

A simple CRM (Customer Relationship Management) backend built with Express, MongoDB, and JWT Authentication.
This project manages Users, Customers, and Cases, with role-based access control (Admin / Staff).

🚀 Features

User Authentication (JWT-based login)

Role-based Access:

Admin can add users

Staff can manage customers & cases

Customer Management: Add, Edit, Delete, View

Case Management: Assign cases to staff with priority levels

Secure APIs with middleware authentication

🛠️ Tech Stack

Node.js + Express.js

MongoDB + Mongoose

JWT Authentication

bcrypt for password hashing

📂 Project Structure
Assignment CRM
│── controllers/       # Request handlers (users, customers, cases)
│── media/             # Postman request screenshots
│── middlewares/       # Authentication & role-based middleware
│── models/            # Mongoose schemas & models
│── routes/            # Express routes
│── .env               # Environment variables
│── server.js          # Main server file
│── package.json       


📬 API Endpoints
🔑 User APIs
Method	Endpoint	Description	Access
GET	/users	Get all users	Public
POST	/users/login	Login user (JWT token)	Public
POST	/users/add	Add new user	Admin
👥 Customer APIs
Method	Endpoint	Description	Access
GET	/customers	Get all customers	Public
POST	/customers/addcstmr	Add new customer	Staff
PATCH	/customers/edit/:id	Update customer by ID	Staff
DELETE	/customers/delete/:id	Delete customer by ID	Staff
📂 Case APIs
Method	Endpoint	Description	Access
GET	/cases	Get all cases	Public
POST	/cases/addCase	Create new case	Public
PATCH	/cases/update/:id	Update case by ID	Staff

📷 Postman API Testing

### Add User
![Add User](./media/add_user.png)

### Add Customer
![Add Customer](./media/add_customer.png)

### Edit Customer
![Edit Customer](./media/edit_customer.png)

### Delete Customer
![Delete Customer](./media/delete_customer.png)

### Add Case
![Add Case](./media/add_case.png)

### Edit Case
![Edit Case](./media/edit_case.png)
