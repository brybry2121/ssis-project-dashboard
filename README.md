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
