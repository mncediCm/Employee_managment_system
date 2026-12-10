# PeopleDesk – Employee Management System

**Developed by:** Mncedisi Masuku  
**Project Type:** Web Application  
**Technology:** React.js, JavaScript, HTML5 and CSS3

## 1. Project Overview

PeopleDesk is a web-based Employee Management System developed to simplify the process of managing employee information within an organisation.

The application provides an interactive dashboard where administrators can view employee statistics, register new employees, update existing records, remove employees and organise employee information.

The main purpose of this project is to demonstrate how modern web development technologies can be used to develop an organised, responsive and user-friendly employee management application.

## 2. Project Objectives

The objectives of this project are to:

- Develop a responsive employee management interface.
- Simplify employee registration and record management.
- Implement CRUD (Create, Read, Update and Delete) operations.
- Provide search and filtering functionality.
- Display important employee statistics.
- Allow employee records to be exported in CSV format.
- Implement browser-based data persistence.

## 3. Main Features

### Dashboard

Displays an overview of the organisation's workforce, including:
- Total number of employees.
- Active employees.
- Employees currently on leave.
- Number of departments.

### Employee Management

Administrators can:
- Add new employee records.
- View registered employees.
- Update employee information.
- Delete employee records.

### Search and Filtering

Users can search employees using their names, email addresses or job titles. Records can also be filtered according to department and employment status.

### CSV Export

The application allows users to export employee records into a CSV file for reporting and record-keeping purposes.

### Data Persistence

Employee information is automatically saved using browser LocalStorage, allowing records to remain available after refreshing the application on the same browser.

### Responsive Design

The interface is designed to work across desktop computers, tablets and mobile devices.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building reusable UI components |
| JavaScript | Application logic and functionality |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| Vite | Development server and build tool |
| LocalStorage | Browser-based data storage |

## 5. Installation and Execution

To run the project locally:

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Open the integrated terminal.
4. Install the required dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal.

To generate a production build, execute:

```bash
npm run build
```

## 6. Application Limitations

The current implementation uses browser LocalStorage instead of a remote database. This means employee records are stored locally in the browser rather than being shared across multiple users or devices.

The application is currently a frontend implementation and does not include server-side authentication or database integration.

## 7. Future Improvements

Possible future improvements include:

- MySQL database integration.
- Administrator authentication and access control.
- Employee profile photographs.
- Payroll and salary management.
- Attendance tracking.
- Advanced reporting functionality.

## 8. Conclusion

Developing PeopleDesk provided an opportunity to apply practical web development concepts, particularly React component development, state management, CRUD operations, form validation and responsive interface design.

The project demonstrates how an interactive web application can simplify employee record management while providing a foundation for further development into a more comprehensive organisational management system.
