# Enterprise Data Integration ETL Project

An end-to-end SQL Server Integration Services (SSIS) project demonstrating enterprise data integration across multiple source systems, including Text Files, Excel Files, and SQL Server databases. This project showcases ETL development, data migration, data conversion, staging architecture, validation, and SQL Server integration techniques commonly used in real-world data engineering environments.

> **Project Scope:** 3 ETL solutions in a single project portfolio:
>
> - Text File → SQL Server
> - SQL Server → SQL Server
> - Excel → SQL Server

> **Result:** Successfully implemented and validated multiple ETL pipelines using SSIS, SQL Server, Flat Files, and Excel-based sources while demonstrating real-world data integration patterns.

## Overview

Organizations receive operational data from multiple sources and formats. This project demonstrates how SSIS can be used to extract, transform, validate, and load data into SQL Server using three common enterprise integration scenarios.

The project covers:

- ETL development using SSIS
- Flat File ingestion
- Excel integration
- SQL-to-SQL data migration
- Data conversion and transformation
- Staging table design
- Data validation techniques
- OLE DB connection management
- Production ETL workflow concepts

## Architecture

```text
Text Files ──▶ SSIS ──▶ SQL Server
Excel Files ──▶ SSIS ──▶ SQL Server
SQL Server  ──▶ SSIS ──▶ SQL Server
```

## Technology Stack

- SQL Server
- SSIS (SQL Server Integration Services)
- T-SQL
- Visual Studio (SSDT)
- Microsoft Excel
- Flat Files (`.txt`)
- OLE DB Connection Managers

## ETL Scenarios

### Scenario 1: Text File to SQL Server

**Objective:** Load employee data from a structured text file into SQL Server using SSIS.

- **Key Components:**
  - Flat File Connection Manager
  - Flat File Source
  - OLE DB Destination
  - SQL Server Employee Table
  - Data Validation
- **Outcome:**
  - Imported employee records from text files
  - Loaded data into SQL Server tables
  - Verified successful row insertion
  - Demonstrated Flat File ETL workflow

### Scenario 2: SQL Server to SQL Server

**Objective:** Transfer employee data between SQL Server databases using SSIS.

- **Key Components:**
  - Source Database (`LearningSSIS`)
  - Destination Database (`LearningSSIS2`)
  - OLE DB Source
  - OLE DB Destination
  - SQL Server Data Migration
- **Outcome:**
  - Successfully migrated records between SQL Server databases
  - Implemented source and destination connection managers
  - Validated record movement and data consistency
  - Demonstrated SQL-to-SQL ETL architecture

### Scenario 3: Excel to SQL Server

**Objective:** Load Excel-based prospect data into SQL Server staging tables.

- **Key Components:**
  - Excel Connection Manager
  - Excel Source
  - Data Conversion Transformation
  - OLE DB Destination
  - Staging Table Architecture
- **Outcome:**
  - Loaded 1,192 prospect records from Excel
  - Performed data-type conversion and validation
  - Implemented staging architecture
  - Prevented duplicate loading using Execute SQL Task and table truncation
  - Validated successful SQL Server integration

## Key Achievements

✅ Multi-source data integration

✅ Text File to SQL Server ETL

✅ SQL Server to SQL Server Migration

✅ Excel to SQL Server Integration

✅ SSIS Package Development

✅ Data Conversion and Transformation

✅ Staging Table Architecture

✅ SQL Server Data Validation

✅ OLE DB Connectivity

✅ ETL Automation Workflows

✅ Production ETL Design Concepts

## Screenshots

> **Note for Recruiters and Hiring Managers:** This README includes a curated selection of screenshots highlighting the most important stages of the project. The complete implementation contains detailed step-by-step documentation, configuration examples, ETL workflows, connection manager setups, package executions, data validation procedures, and successful loading results. The screenshots below provide a concise overview of the complete end-to-end solution while showcasing the key technical skills demonstrated throughout the project.

### Scenario 1 – Text File to SQL Server

#### Step 1 – Database Creation

Created the `LearningSSIS` database to store employee data loaded from text files.
![Database Creation](images/textfile-step001.png)

#### Step 2 – Employee Table Setup

Created the `dbo.Employee` table with employee ID, name, job title, and salary fields.
![Employee Table Setup](images/textfile-step002.png)

#### Step 9 – Text File Preview

Verified employee records from the source text file before ETL processing.
![Text File Preview](images/textfile-step009.png)

#### Step 19 – Text File ETL Execution

Successfully transferred employee data from a text file into SQL Server using SSIS.
![Text File ETL Execution](images/textfile-step019.png)

#### Step 20 – Data Verification

Validated that all employee records were successfully loaded into SQL Server.
![Data Verification](images/textfile-step020.png)

### Scenario 2 – SQL Server to SQL Server

#### Step 10 – Database Connections

Configured source and destination SQL Server connection managers.
![Database Connections](images/sql-to-step010.png)

#### Step 14 – Data Migration Flow

Built a SQL-to-SQL ETL pipeline using OLE DB Source and OLE DB Destination.
![Data Migration Flow](images/sql-to-step014.png)

#### Step 19 – Migration Execution

Successfully migrated employee records between SQL Server databases.
![Migration Execution](images/sql-to-step019.png)

#### Step 20 – Target Table Validation

Verified that all records were transferred correctly into the destination database.
![Target Table Validation](images/sql-to-step020.png)

### Scenario 3 – Excel to SQL Server

#### Step 18 – Excel ETL Flow

Configured an ETL pipeline to import Excel prospect data into SQL Server staging tables.
![Excel ETL Flow](images/excel-step018.png)

#### Step 21 – Data Conversion

Converted Excel Unicode fields into SQL Server-compatible data types.
![Data Conversion](images/excel-step021.png)

#### Step 22 – Data Type Mapping Setup

Configured output aliases and string data types for staging table compatibility.
![Data Type Mapping Setup](images/excel-step022.png)

### Additional Screenshots (Optional)

_(Upload `excel-step028.png`, `excel-step029.png`, `excel-step030.png`, and `excel-step034.png` to `images/` if you want to include the 1,192-row load verification and truncation workflow screenshots as well.)_

- **Step 28 – ETL Execution Success:** `images/excel-step028.png` — Successfully loaded 1,192 prospect records from Excel into SQL Server.
- **Step 29 – Staging Table Validation:** `images/excel-step029.png` — Validated loaded records in the SQL Server staging table.
- **Step 30 – Table Truncation Process:** `images/excel-step030.png` — Implemented an automated staging table reset to prevent duplicate records on re-runs.
- **Step 34 – Automated ETL Workflow:** `images/excel-step034.png` — Executed the complete ETL process including table truncation and data loading.

## Project Results & Skills Demonstrated

- ETL Development
- SSIS
- SQL Server
- T-SQL
- Data Migration
- Data Transformation
- Data Validation
- Excel Integration
- Flat File Processing
- OLE DB Connectivity
- Staging Architecture
- Enterprise Data Integration

## Live Project

- **Web Application:** https://ssis-project-dashboard.vercel.app
- **GitHub Repository:** https://github.com/brybry2121/ssis-project-dashboard

## Author

Birhanu Bizuwork

- Email: biretes@gmail.com
- LinkedIn: https://www.linkedin.com/in/birhanubizuwork

## License

MIT License
