// Hard-coded Questions and Hands-on Content
const rawQuestionSets = [
  {
    id: "mod2-handsons",
    name: "Module 2 - Hands-on Exam",
    createdAt: new Date().toISOString(),
    fileType: "txt",
    questions: [
      {
        question: "Enumerate the steps to create and release a Customizing transport with description [EXAM] and project ALPS TRAIN:",
        type: "open_ended",
        answer: "1. Go to transaction SE09\n2. Click Create\n3. Select Check (Customizing Request)\n4. Fill Short Description: [EXAM] Customizing Transport\n5. Fill Project: ALPS TRAIN\n6. Save the transport\n7. Release the transport",
        explanation: "This follows the source hands-on answer file for creating a new Customizing transport and releasing it.",
        category: "enumeration"
      }
    ]
  },
  {
    id: "mod3-handsons",
    name: "Module 3 - Hands-on Exam",
    createdAt: new Date().toISOString(),
    fileType: "txt",
    questions: [
      {
        question: "Enumerate the steps to find SAP System Data including Release-SP component information:",
        type: "open_ended",
        answer: "1. Open SAP GUI\n2. Click System\n3. Click Status\n4. Scroll down to SAP System Data\n5. Click the magnifying glass\n6. Find the Release-SP component information needed",
        explanation: "This follows the source hands-on answer file for checking system information in SAP GUI.",
        category: "enumeration"
      }
    ]
  },
  {
    id: "mod4-handsons",
    name: "Module 4 - Hands-on Exam",
    createdAt: new Date().toISOString(),
    fileType: "txt",
    questions: [
      {
        question: "Enumerate the steps to create a background job named ZTEST_<Username> with program RSWAITSEC:",
        type: "open_ended",
        answer: "1. Open transaction SM36\n2. Enter Job Name: ZTEST_<your SAP username>\n3. Leave Job Class as C\n4. Click Start Condition\n5. Choose Immediate\n6. Click Save\n7. Click Step\n8. Enter ABAP Program: RSWAITSEC\n9. Leave Variant blank\n10. Verify your SAP user is auto-filled\n11. Click Save\n12. Click Save again on the main SM36 screen\n13. Go to SM37 to verify the job status",
        explanation: "This follows the source hands-on answer file for creating and verifying a background job.",
        category: "enumeration"
      }
    ]
  },
  {
    id: "mod7-handsons",
    name: "Module 7 - Hands-on Exam",
    createdAt: new Date().toISOString(),
    fileType: "txt",
    questions: [
      {
        question: "Enumerate the steps to create a user with ID Z(Username):",
        type: "open_ended",
        answer: "1. Open transaction SU01\n2. Input User ID: Z<your username>\n3. Click Create User\n4. Deactivate password\n5. Save",
        explanation: "This follows the source hands-on answer file for creating a user in SAP.",
        category: "enumeration"
      }
    ]
  },
  {
    id: "mod3-kc",
    name: "Module 3 - Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "Which of the following are SPAM pre-requisites?",
        type: "multiple_choice",
        options: ["A. Enough space in the system", "B. EWA alert must be activated", "C. RDD* jobs should be released", "D. SPAD authorization"],
        answer: "A",
        explanation: "Before using SPAM, the system must have enough free space and the RDD background jobs should be released. EWA alerts and SPAD authorization are not required prerequisites.",
        correctAnswers: ["A", "C"]
      },
      {
        question: "Transaction code to import add-ons:",
        type: "multiple_choice",
        options: ["A. SPAD", "B. SAINT", "C. SPAM", "D. SNOTE"],
        answer: "B",
        explanation: "SAINT stands for SAP Add-On Installation Tool and is used to install or import SAP add-ons."
      },
      {
        question: "Additional programs which enhance the functionality of existing programs:",
        type: "multiple_choice",
        options: ["A. CRT", "B. Plug-ins", "C. SAP Note", "D. Support Package"],
        answer: "B",
        explanation: "Plug-ins are additional software components that extend or improve the functionality of existing SAP programs or systems."
      },
      {
        question: "Repository objects are adjusted with transaction:",
        type: "multiple_choice",
        options: ["A. SPAU", "B. None are correct", "C. All are correct", "D. SPDD"],
        answer: "D",
        explanation: "SPDD is used to adjust ABAP Dictionary and repository-related objects during upgrades."
      },
      {
        question: "True or False: You can implement KBAs using SNOTE.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "KBA (Knowledge Base Articles) only provide information or troubleshooting guidance. They do not contain correction instructions."
      },
      {
        question: "Contains updates and improvements to Support Package Manager and SAP Add-On Installation Tool:",
        type: "multiple_choice",
        options: ["A. SPAM", "B. PAT", "C. CRT", "D. SAINT"],
        answer: "A",
        explanation: "SPAM updates may include improvements and fixes for both the Support Package Manager and the SAINT tool."
      },
      {
        question: "When should a support package be applied?",
        type: "multiple_choice",
        options: ["A. When a SAP Note requests for it", "B. When SAP releases a new version", "C. When you need it", "D. None are correct"],
        answer: "A",
        explanation: "SAP Notes may require a specific support package level before implementing fixes or features."
      },
      {
        question: "ABAP Dictionary objects are adjusted with transaction:",
        type: "multiple_choice",
        options: ["A. All are correct", "B. None are correct", "C. SPAU", "D. SPDD"],
        answer: "D",
        explanation: "SPDD is specifically used for adjusting ABAP Dictionary objects during system upgrades."
      },
      {
        question: "Transaction code for Note Assistant:",
        type: "multiple_choice",
        options: ["A. SAINT", "B. SNOTE", "C. SPAD", "D. SPAM"],
        answer: "B",
        explanation: "SNOTE is the SAP transaction used to implement and manage SAP Notes."
      },
      {
        question: "Which of the following are sample Add-ons?",
        type: "multiple_choice",
        options: ["A. None are correct", "B. All are correct", "C. Plug-ins", "D. Industry Solutions"],
        answer: "B",
        explanation: "Both Plug-ins and Industry Solutions are examples of SAP add-ons."
      },
      {
        question: "Bundle of corrections that fixes errors in the ABAP repository:",
        type: "multiple_choice",
        options: ["A. Add-ons", "B. SAP Note", "C. Support Package", "D. Plug-ins"],
        answer: "C",
        explanation: "A Support Package is a collection of fixes and corrections for SAP systems."
      },
      {
        question: "Where can you get support package installers?",
        type: "multiple_choice",
        options: ["A. SAP Marketplace", "B. All are correct", "C. SAP Help", "D. None are correct"],
        answer: "A",
        explanation: "Support package installers are downloaded from the SAP Marketplace or SAP Support Portal."
      },
      {
        question: "True or False: Support Package Stacks are sets of support packages and patches for a product version that are best implemented together.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "A Support Package Stack (SPS) is a tested collection of support packages recommended by SAP."
      },
      {
        question: "True or False: You can apply support packages from any client.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "Support packages should be applied in the proper administration client (commonly client 000)."
      }
    ]
  },
  {
    id: "mod4-kc",
    name: "Module 4 - Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "Job scheduled with Event ID 'JSTART', no argument. When event 'JSTART' is triggered with argument 'A'",
        type: "multiple_choice",
        options: ["A. Job starts", "B. Job does not start", "C. None are correct", "D. Job cancels"],
        answer: "B",
        explanation: "The triggered event must exactly match the event definition. Since the job was scheduled with no argument, triggering with argument 'A' doesn't match."
      },
      {
        question: "Transaction code to schedule SAP predefined cleanup jobs:",
        type: "multiple_choice",
        options: ["A. SM35", "B. SM37", "C. SM62", "D. SM36"],
        answer: "D",
        explanation: "SM36 is used to define and schedule background jobs in SAP."
      },
      {
        question: "True or False: In Event-based scheduling, an event is triggered by either an SAP or a non-SAP program.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "SAP allows events to be triggered internally by SAP programs or externally by non-SAP programs."
      },
      {
        question: "Transaction code to define a job:",
        type: "multiple_choice",
        options: ["A. SM37", "B. SM35", "C. SM36", "D. SM62"],
        answer: "C",
        explanation: "SM36 is used for creating, defining, and scheduling background jobs."
      },
      {
        question: "What type of user is advisable to use as step user?",
        type: "multiple_choice",
        options: ["A. System", "B. Dialog", "C. Service", "D. Reference"],
        answer: "A",
        explanation: "A System user is intended for background processing and doesn't require interactive logon."
      },
      {
        question: "Parameter to increase lock table size:",
        type: "multiple_choice",
        options: ["A. rdisp/wp_no_vb", "B. rdisp/wp_no_enq", "C. rdisp/vbmail", "D. enqueue/table_size"],
        answer: "D",
        explanation: "The enqueue/table_size parameter controls the size of the SAP lock table."
      },
      {
        question: "By default, the automatic job scheduler runs every 60 seconds. What system instance profile parameter changes this?",
        type: "multiple_choice",
        options: ["A. rdisp/btcname", "B. rdisp/mshost", "C. rsdisp/max_wprun_time", "D. rdisp/btctime"],
        answer: "D",
        explanation: "rdisp/btctime specifies how often the background scheduler checks for jobs to execute."
      },
      {
        question: "True or False: An operation mode also includes all settings for the R/3 main memory areas.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "Operation modes manage work process distribution and memory resource allocation."
      },
      {
        question: "What does status 'READY' mean for a background job?",
        type: "multiple_choice",
        options: ["A. Job scheduling was completed and saved", "B. Job waiting for sys resources availability", "C. Job is waiting for user execution", "D. Job was executed and is ready to print"],
        answer: "B",
        explanation: "A READY job has been released and is waiting for an available background work process."
      },
      {
        question: "A server is set up with 3 work processes for background processing. The Class A field is set to 1. Three Class C jobs arrive. Which statement is true?",
        type: "multiple_choice",
        options: ["A. All 3 jobs will run", "B. 3rd job will wait until 1st 2 jobs complete", "C. 2nd and 3rd job will wait", "D. No jobs will run"],
        answer: "B",
        explanation: "Only two work processes are available for Class C jobs. The third Class C job must wait."
      },
      {
        question: "True or False: An operation mode describes the number and type of work processes on one or more instances.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "Operation modes define the number and types of SAP work processes assigned to instances."
      },
      {
        question: "Which has higher priority?",
        type: "multiple_choice",
        options: ["A. v1, v2, v3 has the same priority", "B. v3", "C. v2", "D. v1"],
        answer: "D",
        explanation: "V1 updates are the highest priority because they contain critical business transactions."
      },
      {
        question: "Which of the following are possible job start conditions?",
        type: "multiple_choice",
        options: ["A. All are correct", "B. Workday/time", "C. After event", "D. At operation mode"],
        answer: "A",
        explanation: "SAP jobs can start based on schedules, events, or operation mode switches."
      },
      {
        question: "Transaction code for analyzing job details:",
        type: "multiple_choice",
        options: ["A. SM37", "B. SM36", "C. SM62", "D. SM35"],
        answer: "A",
        explanation: "SM37 is used to monitor, analyze, and troubleshoot background jobs."
      },
      {
        question: "Jobs in this/these status can be modified — deleted, unreleased, or prevented from running:",
        type: "multiple_choice",
        options: ["A. All are correct", "B. Released", "C. Scheduled", "D. None are correct"],
        answer: "C",
        explanation: "Scheduled jobs are not yet released, so they can still be modified or deleted."
      },
      {
        question: "Transaction code to maintain and view events:",
        type: "multiple_choice",
        options: ["A. SM37", "B. SM35", "C. SM62", "D. SM36"],
        answer: "C",
        explanation: "SM62 is used to define, maintain, and display SAP background processing events."
      }
    ]
  },
  {
    id: "mod5-ch1-kc",
    name: "Module 5 Chapter 1 - SAP HANA Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "Identify which server contains landscape information about the system as a whole and which tenant databases exist:",
        type: "multiple_choice",
        options: ["A. Index Server", "B. Name Server", "C. Preprocessor Server", "D. Compile Server"],
        answer: "B",
        explanation: "Name Server contains landscape information about the system and all tenant databases."
      },
      {
        question: "True or False: Redo log entries written by SAP HANA are write-ahead log entries that are written before the actual data is written.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "Redo logs use write-ahead logging, meaning entries are written before actual data."
      },
      {
        question: "True or False: Preprocessor and Compile servers run on the Tenant Database and serve only their specific tenant.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "Preprocessor and Compile servers run on the System Database and serve all tenant databases."
      },
      {
        question: "Enumerate the automatic log backup triggers in SAP HANA (Normal Mode + Auto Log Backup Enabled):",
        type: "open_ended",
        answer: "1. Log segment is full\n2. Database is started\n\nNote: Database being stopped does NOT trigger log backup.",
        explanation: "Log segments are automatically backed up when they reach capacity and when the database starts."
      },
      {
        question: "Multiple Choice: Which backup type is the smallest?",
        type: "multiple_choice",
        options: ["A. Full Backup", "B. Differential Backup", "C. Incremental Backup", "D. Transaction Log Backup"],
        answer: "C",
        explanation: "Incremental Backup is the smallest because it only contains data pages that have changed."
      },
      {
        question: "Identification: In which tool/interface should recovery be triggered in SAP HANA?",
        type: "multiple_choice",
        options: ["A. DBACOCKPIT", "B. SAP HANA Cockpit", "C. SAP GUI", "D. Command Line Interface"],
        answer: "B",
        explanation: "Recovery is performed via SAP HANA Cockpit, not DBACOCKPIT or other interfaces."
      },
      {
        question: "True or False: In normal log mode, the system automatically creates log backups that can be used for recovery in addition to data backups.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "In normal log mode, automatic log backups are created for recovery purposes alongside data backups."
      }
    ]
  },
  {
    id: "mod5-ch2-kc",
    name: "Module 5 Chapter 2 - Oracle Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "Identification: What is the graceful shutdown command for an Oracle database?",
        type: "multiple_choice",
        options: ["A. shutdown abort", "B. shutdown immediate", "C. shutdown transactional", "D. shutdown normal"],
        answer: "B",
        explanation: "shutdown immediate is the graceful shutdown command that properly closes connections."
      },
      {
        question: "True or False: A tablespace can contain more than one datafile.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "A tablespace can contain one or more datafiles for data storage."
      },
      {
        question: "Enumerate the three stages of Oracle database startup:",
        type: "open_ended",
        answer: "1. Nomount - Database is started but not mounted\n2. Mount - Database is mounted but not opened\n3. Open - Database is fully opened and ready for use",
        explanation: "These three stages must be completed in sequence for a successful database startup."
      },
      {
        question: "Multiple Choice: After instance recovery, the database is consistent and returns to its committed data status. This is called:",
        type: "multiple_choice",
        options: ["A. Partial recovery", "B. Complete database recovery", "C. Crash recovery", "D. Tablespace recovery"],
        answer: "B",
        explanation: "Complete database recovery returns the database to a consistent state with committed data."
      },
      {
        question: "Identification: What is the primary function of indexes in Oracle?",
        type: "multiple_choice",
        options: ["A. Store data permanently", "B. Speed up data retrieval from tables", "C. Manage transactions", "D. Control user access"],
        answer: "B",
        explanation: "Indexes speed up the retrieval of data from tables by providing faster lookup mechanisms."
      },
      {
        question: "True or False: The CKPT process is responsible for accelerating the writing of checkpoints to disk.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "CKPT is the checkpoint process that accelerates writing checkpoints to disk."
      },
      {
        question: "Identification: Who owns the data layer (datafiles) in Oracle?",
        type: "multiple_choice",
        options: ["A. root user", "B. ora<sid>", "C. system user", "D. oracle user"],
        answer: "B",
        explanation: "The data layer (datafiles) is owned by the ora<sid> user (e.g., oraprd for PRD instance)."
      }
    ]
  },
  {
    id: "mod5-ch3-kc",
    name: "Module 5 Chapter 3 - SAP ASE Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "Identification: Which database serves as a template or prototype for new user databases in SAP ASE?",
        type: "multiple_choice",
        options: ["A. tempdb", "B. model", "C. sybsystemdb", "D. master"],
        answer: "B",
        explanation: "The 'model' database serves as a template for creating new user databases."
      },
      {
        question: "True or False: The error log in SAP ASE is normally located at $SYBASE/$SYBASE_ASE/install",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "The error log is normally stored in the $SYBASE/$SYBASE_ASE/install directory."
      },
      {
        question: "Enumerate the required databases in SAP ASE:",
        type: "open_ended",
        answer: "1. master - Contains system tables\n2. tempdb - Temporary database\n3. model - Template for new databases\n4. sybsystemdb - System database\n5. sybsystemprocs - System stored procedures",
        explanation: "These are all required system databases that must exist in SAP ASE."
      },
      {
        question: "Multiple Choice: What is the platform-independent tool used to monitor and administer SAP ASE?",
        type: "multiple_choice",
        options: ["A. isql", "B. DBACOCKPIT", "C. SAP Cockpit", "D. sqsh"],
        answer: "B",
        explanation: "DBACOCKPIT (Transaction Code: DBACOCKPIT) is the platform-independent monitoring tool."
      },
      {
        question: "True or False: The RUNSERVER file is located in the $SYBASE_ASE/install directory.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "The RUNSERVER file is located at $SYBASE_ASE/install"
      },
      {
        question: "Identification: What command is used to start an ASE database?",
        type: "multiple_choice",
        options: ["A. startdb", "B. start -f RUN_PRD", "C. startserver -f RUN_PRD", "D. begin database PRD"],
        answer: "C",
        explanation: "The startserver command with the -f flag and RUN file is used to start ASE database."
      },
      {
        question: "Enumerate the steps to start ASE Database PRD:",
        type: "open_ended",
        answer: "1. Log in as ASE admin user: su - sybprd\n2. Navigate to install directory: cd $SYBASE_ASE/install\n3. Start the database: startserver -f RUN_PRD",
        explanation: "Follow these steps in order to properly start an ASE database instance."
      }
    ]
  },
  {
    id: "mod5-ch4-kc",
    name: "Module 5 Chapter 4 - MS SQL Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "True or False: A differential database backup is much smaller in size than a full database backup.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "Differential backups only contain data pages changed since the last full backup."
      },
      {
        question: "Identification: What recovery technique continually backs up transaction logs and keeps a destination database synchronized?",
        type: "multiple_choice",
        options: ["A. Mirroring", "B. Log Shipping", "C. Replication", "D. Clustering"],
        answer: "B",
        explanation: "Log Shipping maintains a synchronized standby database by continuously backing up and restoring transaction logs."
      },
      {
        question: "Enumerate the three types of Recovery Models in MS SQL:",
        type: "open_ended",
        answer: "1. Full Recovery Model - Full protection with all transaction logs\n2. Bulk-Logged Recovery Model - Less logging for bulk operations\n3. Simple Recovery Model - Minimal transaction log retention\n\nNote: For SAP Production systems, use Full Recovery Model only.",
        explanation: "All three recovery models exist, but production SAP systems must use Full Recovery Model."
      },
      {
        question: "Multiple Choice: Where should MS SQL database be stopped?",
        type: "multiple_choice",
        options: ["A. DBACOCKPIT", "B. SQL Server Configuration Manager", "C. SQL Server Management Studio", "D. Command Prompt"],
        answer: "B",
        explanation: "MS SQL database should be stopped through SQL Server Configuration Manager."
      },
      {
        question: "True or False: SQL Server Agent needs to be started only when executing a backup.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "SQL Server Agent must always be running as it handles scheduled tasks and jobs."
      },
      {
        question: "Identification: What physically stores data in the form of data pages in MS SQL?",
        type: "multiple_choice",
        options: ["A. Log File", "B. Data File", "C. Backup File", "D. Transaction Log"],
        answer: "B",
        explanation: "Data Files physically store data organized as data pages."
      },
      {
        question: "Enumerate the correct order to stop MS SQL Database:",
        type: "open_ended",
        answer: "1. Start SQL Server Configuration Manager\n2. Select SQL Server Services\n3. Select MSSQLServer service → Stop\n4. Select SQL Server Agent service → Stop",
        explanation: "Always stop the SQL Server service before stopping SQL Server Agent."
      }
    ]
  },
  {
    id: "mod5-ch5-kc",
    name: "Module 5 Chapter 5 - DB2 Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "Identification: Which EDU (Engine Dispatch Unit) ensures that agents doing scans do not have to wait for disk I/O?",
        type: "multiple_choice",
        options: ["A. db2agent", "B. db2loggw", "C. db2pclnr", "D. db2pfchr"],
        answer: "D",
        explanation: "db2pfchr (Prefetchers) pre-loads data to prevent agents from waiting for disk I/O."
      },
      {
        question: "True or False: DB2 is not supported on Windows operating systems.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "DB2 is supported on Linux, UNIX, and Windows platforms."
      },
      {
        question: "True or False: The DB2 instance must be up and running if you want to issue an offline backup command.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "The DB2 instance must be running for offline backups, though the database itself is deactivated."
      },
      {
        question: "Enumerate the main directory locations and their purposes in DB2:",
        type: "open_ended",
        answer: "1. /db2/<DBSID>/db2dump - Error and Diagnostic logs\n2. /db2/<DBSID>/log_dir - Active transaction logs\n3. /db2/<DBSID>/log_archive - Archived logs (commonly used)\n4. /db2/<DBSID>/db2<dbsid>/NODExxxx/SQL00001 - Database directory",
        explanation: "These directories store different types of DB2 database files and logs."
      },
      {
        question: "Multiple Choice: What are the two main DB2 recovery techniques?",
        type: "multiple_choice",
        options: [
          "A. Crash recovery only",
          "B. Restart Recovery and Rollforward Recovery",
          "C. Full recovery only",
          "D. Incremental recovery only"
        ],
        answer: "B",
        explanation: "DB2 supports Restart Recovery (automatic on restart) and Rollforward Recovery (for lost/corrupted disks)."
      },
      {
        question: "Identification: What is the instance owner naming convention for DB2?",
        type: "multiple_choice",
        options: ["A. root", "B. db2", "C. db2<sid>", "D. system"],
        answer: "C",
        explanation: "Instance Owner is always db2<sid> (e.g., db2prd for PRD instance)."
      },
      {
        question: "Enumerate the steps to stop a DB2 database instance:",
        type: "open_ended",
        answer: "1. Switch to DB2 admin user: su - db2prd\n2. Deactivate the database: db2 deactivate database PRD\n3. Stop DB2 instance: db2stop",
        explanation: "Always deactivate the database before stopping the DB2 instance for clean shutdown."
      }
    ]
  },
  {
    id: "mod6-kc",
    name: "Module 6 - System Configuration Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "Where can operation modes be defined?",
        type: "multiple_choice",
        options: ["A. RZ10", "B. RZ04", "C. SMLG", "D. SM63"],
        answer: "B",
        explanation: "Transaction RZ04 is used to define and maintain Operation Modes."
      },
      {
        question: "Created for each instance with which profile parameter values can be configured:",
        type: "multiple_choice",
        options: ["A. Default", "B. Kernel default", "C. Start", "D. Instance"],
        answer: "D",
        explanation: "Instance profile is created for each application server instance."
      },
      {
        question: "Gets profile parameter values directly from the source code:",
        type: "multiple_choice",
        options: ["A. Kernel default", "B. Instance", "C. Default", "D. None are correct"],
        answer: "A",
        explanation: "Kernel default gets profile parameter values directly from the source code."
      },
      {
        question: "Which is true about a logon group?",
        type: "multiple_choice",
        options: ["A. Users assigned to same user group", "B. Users with same responsibility", "C. Subset of application servers within R3", "D. All are correct"],
        answer: "C",
        explanation: "A logon group is a subset of application servers that allows dynamic distribution of users."
      },
      {
        question: "What report is run to display a list of active parameters?",
        type: "multiple_choice",
        options: ["A. None are correct", "B. sappfpar", "C. RSPARAM", "D. All are correct"],
        answer: "C",
        explanation: "Report RSPARAM displays active parameters for a particular SAP instance."
      },
      {
        question: "Where can the profile parameters be changed?",
        type: "multiple_choice",
        options: ["A. SMLG", "B. SM63", "C. RZ10", "D. RZ04"],
        answer: "C",
        explanation: "Profile parameters are changed using transaction RZ10 (Edit Profiles)."
      },
      {
        question: "Configured so that the system can flexibly adapt to varying requirements:",
        type: "multiple_choice",
        options: ["A. Logon group", "B. None are correct", "C. Gateway services", "D. Operation mode"],
        answer: "D",
        explanation: "Operation Modes allow the system to flexibly adapt to varying requirements without restarting."
      },
      {
        question: "Transaction where logon groups can be deleted:",
        type: "multiple_choice",
        options: ["A. RZ12", "B. RZ04", "C. SM65", "D. SMLG"],
        answer: "D",
        explanation: "In transaction SMLG, you can create, modify, and delete logon groups."
      }
    ]
  },
  {
    id: "mod6-handsons",
    name: "Module 6 - Hands-on Exam",
    createdAt: new Date().toISOString(),
    fileType: "png",
    questions: [
      {
        question: "Order of steps to maintain a profile parameter in RZ10:",
        type: "open_ended",
        answer: "1. Choose Profile to edit\n2. Choose Extended Maintenance\n3. Create/Update Parameter\n4. Copy then Save",
        explanation: "The image shows the correct sequence for maintaining a profile parameter in RZ10. Restart system is not part of the ordered steps.",
        category: "enumeration"
      }
    ]
  },
  {
    id: "mod8-handsons",
    name: "Module 8 - Hands-on Exam",
    createdAt: new Date().toISOString(),
    fileType: "txt",
    questions: [
      {
        question: "Which DBs are supported for SAP NW 7.5 + OS/400? (Choose 2 and sort A-Z)",
        type: "open_ended",
        answer: "1. DB2/400\n2. SAP HANA DATABASE",
        explanation: "This follows the source answer file. Although the file is named hands-on, the actual item is a direct answer prompt rather than a procedural task.",
        category: "enumeration"
      }
    ]
  },
  {
    id: "mod8-kc",
    name: "Module 8 - System Administration & Monitoring",
    createdAt: new Date().toISOString(),
    fileType: "txt",
    questions: [
      {
        question: "Identification: When is transaction SICK (SAP Initial Consistency Check) required?",
        type: "multiple_choice",
        options: [
          "A. Only during daily system maintenance",
          "B. After an upgrade or migration to verify system consistency",
          "C. Never required, it's optional",
          "D. Only for database backups"
        ],
        answer: "B",
        explanation: "SICK is required immediately after critical system changes like upgrades or migrations to verify kernel and character set consistency."
      },
      {
        question: "True or False: During system startup, if SICK discovers a critical inconsistency, it prevents users from logging on.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "SICK acts as a system guardrail and blocks user logon if it discovers critical inconsistencies that could threaten data integrity."
      },
      {
        question: "Identification: Which transaction code displays all active application servers and their current status?",
        type: "multiple_choice",
        options: ["A. SM37", "B. SM04", "C. SM51", "D. SM21"],
        answer: "C",
        explanation: "SM51 is the System Monitor that shows all active application servers with their instance names and operational states."
      },
      {
        question: "Multiple Choice: Which transaction provides a snapshot of all active users, their terminal IDs, and running transactions?",
        type: "multiple_choice",
        options: ["A. SM04", "B. SM37", "C. ST04", "D. ST03N"],
        answer: "A",
        explanation: "SM04 is the User Overview showing active users, their terminal IDs, and specific transactions being executed."
      },
      {
        question: "True or False: A network problem between the app server and database will result in greater DB time.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "Network delays directly increase DB Time as it measures total elapsed time including data transfer."
      },
      {
        question: "Identification: When a background job terminates abnormally, which transaction should you use to view the job log?",
        type: "multiple_choice",
        options: ["A. SM37", "B. SM36", "C. SM35", "D. SM62"],
        answer: "A",
        explanation: "SM37 provides access to background job logs and details when jobs crash or fail."
      },
      {
        question: "Multiple Choice: For analyzing database locks and preventing data collisions, which transaction is used?",
        type: "multiple_choice",
        options: ["A. SM04", "B. SM12", "C. ST06", "D. ST05"],
        answer: "B",
        explanation: "SM12 manages the SAP Enqueue Lock Table and shows which users hold exclusive locks."
      },
      {
        question: "Identification: Which transaction code analyzes ABAP runtime errors and dumps?",
        type: "multiple_choice",
        options: ["A. ST01", "B. ST02", "C. ST22", "D. ST03N"],
        answer: "C",
        explanation: "ST22 is the ABAP Dump Analysis tool that shows the exact source code line that triggered the error."
      },
      {
        question: "Enumerate the metrics that can be monitored using ST06 (Operating System Monitor):",
        type: "open_ended",
        answer: "1. CPU Utilization\n2. Physical Memory and Swap Space Usage\n3. Disk I/O Performance\n4. Network Interface metrics",
        explanation: "ST06 monitors operating system level resources including CPU, memory, swap, and disk I/O."
      },
      {
        question: "Multiple Choice: Which transaction is used for detailed database performance analysis and buffer monitoring?",
        type: "multiple_choice",
        options: ["A. ST02", "B. ST04", "C. ST06", "D. ST05"],
        answer: "B",
        explanation: "ST04 is the Database Performance Monitor tracking cache hit ratios and tablespace allocations."
      },
      {
        question: "Identification: For analyzing workload distribution and response time bottlenecks, which transaction should be used?",
        type: "multiple_choice",
        options: ["A. ST02", "B. ST03N", "C. ST04", "D. ST05"],
        answer: "B",
        explanation: "ST03N is the Workload Monitor breaking down response times by task type and user ID."
      },
      {
        question: "Enumerate the methods to identify expensive SQL statements consuming database resources:",
        type: "open_ended",
        answer: "1. Use ST04 for historical expensive SQL statements\n2. Use ST05 (Performance Trace) for real-time tracing\n3. Enable SQL tracing to monitor database interactions\n4. Analyze the database log for long-running queries",
        explanation: "Both ST04 and ST05 can be used to identify resource-intensive SQL statements."
      },
      {
        question: "True or False: The main purpose of system monitoring is ONLY to check if the server is available.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "System monitoring includes evaluating performance metrics, buffers, locks, and database health, not just server availability."
      }
    ]
  },
  {
    id: "mod9-kc",
    name: "Module 9 - SAP Services & Support Portal",
    createdAt: new Date().toISOString(),
    fileType: "txt",
    questions: [
      {
        question: "Identification: What is required to perform OS/DB Migration based on installation number?",
        type: "multiple_choice",
        options: ["A. License key", "B. Migration key", "C. Installation certificate", "D. Support ticket"],
        answer: "B",
        explanation: "A Migration Key is required for OS/DB Migration based on the installation number."
      },
      {
        question: "True or False: Registering a developer requires a developer OSS account.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "Developer registration does not require a separate developer OSS account."
      },
      {
        question: "True or False: Logging into OSS requires an R3 account.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "OSS login does not require an R3 account."
      },
      {
        question: "Identification: Where can developers connect with experts, ask questions, or answer someone else's questions?",
        type: "multiple_choice",
        options: ["A. OSS", "B. SAP Community", "C. SAP Marketplace", "D. Support Portal"],
        answer: "B",
        explanation: "SAP Community is where developers can connect with experts and collaborate."
      },
      {
        question: "Identification: Where can SAP software related to new system installations and upgrades be downloaded?",
        type: "multiple_choice",
        options: ["A. SAP Community", "B. Product Availability Matrix", "C. SAP Marketplace", "D. Installation and Upgrades section"],
        answer: "D",
        explanation: "Software for installations and upgrades can be downloaded from the Installation & Upgrades section."
      },
      {
        question: "Multiple Choice: What is the one stop shop for all support needs including software access, technical support, and documentation?",
        type: "multiple_choice",
        options: ["A. SAP Community", "B. SAP Marketplace", "C. support.sap.com", "D. OSS"],
        answer: "C",
        explanation: "support.sap.com is the comprehensive portal for all support needs and documentation."
      },
      {
        question: "Identification: Which resource provides information about SAP software releases including release types and maintenance durations?",
        type: "multiple_choice",
        options: ["A. SAP Community", "B. Product Availability Matrix", "C. SAP Marketplace", "D. Installation Guide"],
        answer: "B",
        explanation: "Product Availability Matrix shows release types, maintenance durations, and availability."
      },
      {
        question: "Enumerate the main sections available on support.sap.com:",
        type: "open_ended",
        answer: "1. Software downloads for installations and upgrades\n2. Technical documentation and guides\n3. Support tickets and incident management\n4. SAP Notes knowledge base\n5. Product updates and patches\n6. Security information",
        explanation: "support.sap.com centralizes all support resources and documentation."
      }
    ]
  },
  {
    id: "mod10-kc",
    name: "Module 10 - SAP Solution Manager",
    createdAt: new Date().toISOString(),
    fileType: "txt",
    questions: [
      {
        question: "True or False: SAP Solution Manager can use BW systems in another client.",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "SAP Solution Manager cannot use BW systems from another client."
      },
      {
        question: "Identification: Which SAP Solution Manager function controls changes in system landscapes in a comprehensive workflow?",
        type: "multiple_choice",
        options: [
          "A. Business Process Operations",
          "B. Change Control Management",
          "C. Application Operations",
          "D. System Monitoring"
        ],
        answer: "B",
        explanation: "Change Control Management controls changes in system landscapes comprehensively."
      },
      {
        question: "Multiple Choice: Which SAP Solution Manager function contains tools that support productive operation of core business processes?",
        type: "multiple_choice",
        options: [
          "A. Change Control Management",
          "B. Application Operations",
          "C. Business Process Operations",
          "D. System Infrastructure"
        ],
        answer: "C",
        explanation: "Business Process Operations contains tools for supporting core business processes."
      },
      {
        question: "Identification: Which of the following is a Stand-alone engine connected to SAP Solution Manager?",
        type: "multiple_choice",
        options: [
          "A. SAP Gateway",
          "B. CA APM Introscope Enterprise Manager",
          "C. SAP Netweaver",
          "D. SAP Analytics Cloud"
        ],
        answer: "B",
        explanation: "CA APM Introscope Enterprise Manager is a stand-alone engine connected to Solution Manager."
      },
      {
        question: "Enumerate the ALM (Application Lifecycle Management) offerings provided by SAP:",
        type: "open_ended",
        answer: "1. SAP Solution Manager (SOLMAN)\n2. SAP Cloud ALM\n3. SAP CALM\n4. Tricentis integration",
        explanation: "SAP offers multiple ALM tools to manage the complete application lifecycle."
      },
      {
        question: "Multiple Choice: Which ALM offerings are provided by SAP?",
        type: "multiple_choice",
        options: [
          "A. SAP Solution Manager only",
          "B. SAP Cloud ALM only",
          "C. Tricentis only",
          "D. All are correct (SAP SOLMAN, SAP Cloud ALM, Tricentis)"
        ],
        answer: "D",
        explanation: "All three offerings are ALM solutions provided by or integrated with SAP."
      },
      {
        question: "Identification: Which SAP Solution Manager function monitors the health of the SAP system's technical infrastructure?",
        type: "multiple_choice",
        options: [
          "A. Business Process Operations",
          "B. Change Control Management",
          "C. Application Operations",
          "D. System Infrastructure Monitoring"
        ],
        answer: "C",
        explanation: "Application Operations monitors the health of the SAP system's technical infrastructure components."
      },
      {
        question: "Enumerate the key SAP Solution Manager functions and their purposes:",
        type: "open_ended",
        answer: "1. Business Process Operations - Supports productive operation of core business processes\n2. Change Control Management - Manages system changes and landscape\n3. Application Operations - Monitors technical infrastructure health\n4. Testing - Supports comprehensive testing activities\n5. Documentation - Manages system documentation",
        explanation: "These functions together provide comprehensive system management and support."
      }
    ]
  },
  {
    id: "mod7-kc",
    name: "Module 7 - SAP User Management Knowledge Check",
    createdAt: new Date().toISOString(),
    fileType: "pdf",
    questions: [
      {
        question: "True or False: Transaction codes can be directly assigned to users",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "B",
        explanation: "You cannot directly assign transaction codes to users. Transaction codes are assigned to Roles via PFCG, then roles are assigned to users."
      },
      {
        question: "What are the basic concepts of User Administration?",
        type: "multiple_choice",
        options: ["A. User Master Record only", "B. Authorization only", "C. User Master Record and Authorization", "D. User Groups and Roles"],
        answer: "C",
        explanation: "The basic concepts are User Master Record and SAP Authorization."
      },
      {
        question: "True or False: For derived roles, changes should be done in the parent role and not in the child role",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "Derived Roles inherit from parent roles. Changes must be made in the parent role and distributed to derived roles."
      },
      {
        question: "Transaction code for Role Maintenance:",
        type: "multiple_choice",
        options: ["A. SU01", "B. PFCG", "C. SUIM", "D. RZ10"],
        answer: "B",
        explanation: "PFCG is the standard transaction for role maintenance (creating, modifying, copying roles)."
      },
      {
        question: "User type that does not allow interactive user access. Passwords do not expire:",
        type: "multiple_choice",
        options: ["A. Dialog", "B. Service", "C. System", "D. Communication"],
        answer: "C",
        explanation: "System User does not allow interactive logon and is used for background jobs. Passwords don't expire."
      },
      {
        question: "Roles that inherit the menu structure and functions included from a template role:",
        type: "multiple_choice",
        options: ["A. Single Role", "B. Composite Role", "C. Derived Role", "D. Template Role"],
        answer: "C",
        explanation: "Derived Role inherits menu and functions from a master/template role."
      },
      {
        question: "True or False: The SAP authorization concept is based on the logical relationship between a user ID and the range of system authorizations with which it can be associated",
        type: "multiple_choice",
        options: ["A. True", "B. False"],
        answer: "A",
        explanation: "The authorization concept controls what users can do by linking User IDs with authorizations via roles."
      },
      {
        question: "What are the transaction codes used in analyzing authorization checks?",
        type: "multiple_choice",
        options: ["A. ST01", "B. SU53", "C. ST01 and SU53", "D. ST02"],
        answer: "C",
        explanation: "ST01 is for detailed authorization trace analysis. SU53 shows the last failed authorization check."
      }
    ]
  }
];

function inferQuestionCategory(questionSet, question) {
  const text = `${question.question || ""}`.trim().toLowerCase();
  const setName = `${questionSet.name || ""}`.trim().toLowerCase();
  const options = Array.isArray(question.options) ? question.options : [];
  const normalizedOptions = options.map((option) => option.toLowerCase());
  const isTrueFalseOptionSet =
    options.length === 2 &&
    normalizedOptions.some((option) => option.includes("true")) &&
    normalizedOptions.some((option) => option.includes("false"));

  if (question.category) return question.category;
  if (text.startsWith("true or false")) return "true_false";
  if (text.startsWith("identification:") || text.startsWith("identify ")) return "identification";
  if (text.startsWith("enumerate")) return "enumeration";
  if (isTrueFalseOptionSet) return "true_false";
  if (question.type === "open_ended") return "enumeration";
  if (setName.includes("hands-on")) return "hands_on_activity";
  return "multiple_choice";
}

function normalizeQuestionSet(questionSet) {
  return {
    ...questionSet,
    questions: questionSet.questions.map((question) => ({
      ...question,
      category: inferQuestionCategory(questionSet, question),
    })),
  };
}

export const hardcodedQuestionSets = rawQuestionSets.map(normalizeQuestionSet);
