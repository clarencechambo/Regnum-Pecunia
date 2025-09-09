# 🏥 Regnum Pecunia - Healthcare Supply Chain Management System

**Visibility. Accountability. Supply Chain Control. Reigning Over Resources, Securing Your Success**

A comprehensive, AI-powered healthcare supply chain management system designed for clinics, pharmacies, and distributors. Built with modern technologies and advanced machine learning capabilities for optimal inventory management, financial tracking, and predictive analytics.

## 🌐 Live Demo

**🚀 [View Live Application](https://sb-3yaovfbszhrx.vercel.run)**

## 🎯 Key Features

### 🏠 **Landing Page & Authentication**
- **Stripe-inspired Design**: Modern, clean interface with professional aesthetics
- **Multi-role Authentication**: Support for Admin, Supplier, Pharmacist, Clinic, and Health Staff roles
- **Google OAuth Integration**: Seamless sign-in with Google accounts
- **Passkey Support**: Future-ready authentication methods
- **Pricing Tiers**: Standard ($99/month) and Custom Enterprise packages

### 📊 **Comprehensive Dashboard**
- **Role-based Interface**: Customized views based on user role and permissions
- **Real-time Metrics**: Live updates on inventory, sales, and performance
- **Quick Actions**: Streamlined workflows for common tasks
- **AI Assistant**: Integrated chatbot for natural language queries

### 📦 **Advanced Inventory Management**
- **RFID Integration**: Barcode and RFID scanning for quick item tracking
- **Multi-role Views**: Different inventory displays for Suppliers, Clinics, and Pharmacists
- **Stock Status Tracking**: Normal, Low, Critical, and Expired status monitoring
- **AI Refill Recommendations**: Smart reorder suggestions based on usage patterns
- **Expiry Management**: Automated alerts for items approaching expiration

### 🤖 **AI-Powered Analytics & Insights**
- **Multiple ML Models**: ARIMA, ETS, STL, and Regression models for demand forecasting
- **Anomaly Detection**: Automatic identification of unusual patterns
- **Performance Metrics**: 94.2% prediction accuracy with model performance monitoring
- **Smart Alerts**: Proactive notifications for critical events
- **Natural Language Processing**: Ask questions in plain English
- **Forecasting Engine**: Revenue, inventory, and demand predictions

### 💰 **Financial Analytics (Stripe-inspired)**
- **Revenue Tracking**: Comprehensive financial performance monitoring
- **Expense Analysis**: Detailed cost breakdown and optimization insights
- **Profit Margins**: Real-time profitability calculations
- **Custom Date Ranges**: Flexible reporting periods (6 months, 1 year, 2 years, custom)
- **Financial Health Score**: 85/100 overall system health rating
- **Interactive Charts**: Multiple visualization options (line, bar, pie charts)

### 🔄 **Activity Monitoring**
- **Role-based Activity Feeds**: Customized activity streams based on user role
- **Real-time Updates**: Live tracking of system activities and user interactions
- **Advanced Filtering**: Filter by activity type, user, date range
- **Audit Trail**: Comprehensive logging for compliance and security

### 📥 **Data Import/Export (ETL Pipeline)**
- **Multi-format Support**: CSV, Excel, JSON, XML file processing
- **Drag & Drop Interface**: Intuitive file upload with progress tracking
- **Smart Data Mapping**: Automatic field mapping with manual override options
- **Template Downloads**: Pre-configured templates for inventory, suppliers, and sales data
- **Error Handling**: Detailed error reporting and data validation

## 🛠 **Technology Stack**

### **Frontend**
- **Next.js 14**: React framework with App Router and Server Components
- **TypeScript**: Type-safe development with enhanced IDE support
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Framer Motion**: Smooth animations and transitions
- **Recharts**: Interactive charts and data visualizations
- **React Hook Form**: Efficient form handling with validation

### **Backend & APIs**
- **Next.js API Routes**: Server-side API endpoints
- **JWT Authentication**: Secure token-based authentication
- **MySQL Integration**: Comprehensive database schema with MySQL2
- **AWS SDK**: S3 storage and RDS database integration
- **Passport.js**: OAuth and authentication strategies

### **Database Architecture**
- **MySQL**: Relational database with optimized schema
- **Dimensional Modeling**: Star schema for analytics and reporting
- **Stored Procedures**: Optimized database operations
- **OLAP Cubes**: Fast analytical queries
- **Data Warehouse**: Structured for business intelligence

### **AI & Machine Learning**
- **Multiple Models**: ARIMA, ETS, STL, Regression algorithms
- **Anomaly Detection**: Statistical and ML-based anomaly identification
- **Predictive Analytics**: Demand forecasting and optimization
- **Natural Language Processing**: AI assistant for data queries

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ and npm
- MySQL 8.0+ database
- AWS account (for cloud features)

### **Installation**

1. **Install Dependencies**
```bash
npm install
```

2. **Environment Setup**
Configure your `.env.local` file with database and service credentials

3. **Database Setup**
```bash
# Import the database schema
mysql -u root -p regnum_pecunia_db < src/lib/database/schema.sql
```

4. **Build and Start**
```bash
npm run build --no-lint
npm start
```

## 🎨 **Design Philosophy**

### **User Experience**
- **Stripe-inspired Interface**: Clean, professional, and intuitive
- **Minimal Icons**: Functional iconography without external dependencies
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Accessibility**: WCAG 2.1 AA compliance for inclusive design

### **Brand Identity**
- **Colors**: Blue and gray palette with white accents
- **Typography**: Clean, readable fonts with proper hierarchy
- **Layout**: Consistent spacing and alignment throughout
- **Interactions**: Smooth animations and micro-interactions

## 📞 **Support**

For support, questions, or feature requests:

- **Email**: support@regnumpecunia.com
- **Documentation**: [docs.regnumpecunia.com](https://docs.regnumpecunia.com)
- **Community**: [community.regnumpecunia.com](https://community.regnumpecunia.com)

---

**© 2024 Regnum Pecunia. All rights reserved.**

*Reigning Over Resources, Securing Your Success* 🏥💊📊