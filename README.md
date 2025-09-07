# StudySync
A simple full stack authentication app built with Angular 20 and Flask. Features JWT login, reactive forms, HTTP interceptors, and a modern Angular structure. Starter template for building secure apps with Angular + Python

# 🔐 Angular 20 + Flask Authentication App

This project is a **full-stack web application** built with:  
- **Frontend** → Angular 20 (standalone APIs, functional interceptors, modern routing)  
- **Backend** → Flask (Python) for authentication APIs  

The app provides a **simple and secure login system** with token-based authentication, following **best practices** for modern Angular applications.  

---

## ✨ Features  
- ✅ **Standalone Angular Components** (no `NgModule`)  
- ✅ **Reactive Forms** for validation (username & password)  
- ✅ **JWT Authentication** (token saved in `localStorage`)  
- ✅ **HTTP Interceptor** to attach `Authorization` headers automatically  
- ✅ **Routing setup** (login page + future protected pages like `/topics`)  
- ✅ **Separation of concerns** → `AuthService`, `Interceptor`, `Components`  
- ✅ **Responsive UI** with clean design  

---

## 📂 Project Structure (Frontend)

src/app/ ├── auth/ │   └── login/ │       ├── login.component.ts │       ├── login.component.html │       └── login.component.css ├── core/ │   ├── auth.service.ts │   └── auth.interceptor.ts ├── app.routes.ts └── app.component.ts

---

## ⚡ Tech Stack  
- **Frontend**: Angular 20 (Standalone APIs, Functional Interceptors, HttpClient)  
- **Backend**: Flask (Python 3) with simple `/login` and `/signup` endpoints  
- **Storage**: JWT token in localStorage  
- **Build Tooling**: Angular CLI  

---

## 🚀 Getting Started  

### 1️⃣ Clone the repository  
```bash
git clone https://github.com/your-username/angular20-flask-auth.git
cd angular20-flask-auth

2️⃣ Install frontend dependencies

npm install

3️⃣ Run Angular frontend

ng serve

Frontend runs at: http://localhost:4200/

4️⃣ Run Flask backend

flask run

Backend runs at: http://127.0.0.1:5000/



🔮 Future Enhancements

Add SignupComponent (UI + API integration)

Protect routes with Route Guards (CanActivateFn)

Add TopicsComponent as a protected page after login

Integrate a real database for user persistence

Add logout functionality




👉 This app is a starter template for anyone learning or building a modern authentication system with Angular 20 + Flask.
