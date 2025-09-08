Here are some basic PostgreSQL commands that are commonly used for managing databases, tables, and data:

### 1. **Connect to PostgreSQL**
   - Connect to PostgreSQL from the command line:
     ```bash
     psql -U your_username -d your_database
     ```
   - To connect to a specific database after logging in:
     ```sql
     \c your_database
     ```

### 2. **Database Commands**
   - **List all databases**:
     ```sql
     \l
     ```
   - **Create a new database**:
     ```sql
     CREATE DATABASE database_name;
     ```
   - **Drop (delete) a database**:
     ```sql
     DROP DATABASE database_name;
     ```

### 3. **User Commands**
   - **List all users**:
     ```sql
     \du
     ```
   - **Create a new user**:
     ```sql
     CREATE USER username WITH PASSWORD 'password';
     ```
   - **Grant privileges to a user**:
     ```sql
     GRANT ALL PRIVILEGES ON DATABASE database_name TO username;
     ```
   - **Revoke privileges from a user**:
     ```sql
     REVOKE ALL PRIVILEGES ON DATABASE database_name FROM username;
     ```

### 4. **Table Commands**
   - **List all tables in the current database**:
     ```sql
     \dt
     ```
   - **Create a new table**:
     ```sql
     CREATE TABLE table_name (
         column1_name column1_type constraints,
         column2_name column2_type constraints,
         ...
     );
     ```
     Example:
     ```sql
     CREATE TABLE users (
         id SERIAL PRIMARY KEY,
         name VARCHAR(50),
         email VARCHAR(100) UNIQUE NOT NULL,
         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
     );
     ```
   - **Drop (delete) a table**:
     ```sql
     DROP TABLE table_name;
     ```
   - **Alter a table** (add, drop, or modify columns):
     - Add a column:
       ```sql
       ALTER TABLE table_name ADD COLUMN column_name column_type;
       ```
     - Drop a column:
       ```sql
       ALTER TABLE table_name DROP COLUMN column_name;
       ```
     - Modify a column’s data type:
       ```sql
       ALTER TABLE table_name ALTER COLUMN column_name TYPE new_data_type;
       ```

### 5. **CRUD Operations (Data Manipulation)**
   - **Insert data into a table**:
     ```sql
     INSERT INTO table_name (column1, column2, ...) VALUES (value1, value2, ...);
     ```
   - **Select (query) data**:
     ```sql
     SELECT * FROM table_name;
     ```
     - Select with conditions:
       ```sql
       SELECT * FROM table_name WHERE condition;
       ```
   - **Update data**:
     ```sql
     UPDATE table_name SET column1 = value1, column2 = value2 WHERE condition;
     ```
   - **Delete data**:
     ```sql
     DELETE FROM table_name WHERE condition;
     ```

### 6. **Index Commands**
   - **Create an index**:
     ```sql
     CREATE INDEX index_name ON table_name (column_name);
     ```
   - **Drop an index**:
     ```sql
     DROP INDEX index_name;
     ```

### 7. **View Commands**
   - **Create a view**:
     ```sql
     CREATE VIEW view_name AS SELECT column1, column2 FROM table_name WHERE condition;
     ```
   - **Drop a view**:
     ```sql
     DROP VIEW view_name;
     ```

### 8. **Transactions**
   - **Begin a transaction**:
     ```sql
     BEGIN;
     ```
   - **Commit a transaction** (save changes):
     ```sql
     COMMIT;
     ```
   - **Rollback a transaction** (undo changes):
     ```sql
     ROLLBACK;
     ```

### 9. **Constraints**
   - Add common constraints when creating or altering tables:
     - **Primary Key**: `PRIMARY KEY`
     - **Foreign Key**: `FOREIGN KEY (column_name) REFERENCES other_table(column_name)`
     - **Not Null**: `NOT NULL`
     - **Unique**: `UNIQUE`
     - **Check**: `CHECK (condition)`

### 10. **Miscellaneous Commands**
   - **Show current database**:
     ```sql
     SELECT current_database();
     ```
   - **Show current user**:
     ```sql
     SELECT current_user;
     ```
   - **Exit psql**:
     ```bash
     \q
     ```

These commands cover the essentials for interacting with PostgreSQL, from setting up databases and tables to manipulating data and managing users. Let me know if you need more detailed commands or have specific questions!