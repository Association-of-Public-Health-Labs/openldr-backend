const Sequelize = require("sequelize");

// Over the WireGuard tunnel (10.77.0.1) the CDR is reached on port 1433 directly.
// Naming an instance makes tedious ask SQL Browser on UDP 1434 first, so it is opt-in.
const instanceOption = process.env.DB_INSTANCE_NAME
  ? { instanceName: process.env.DB_INSTANCE_NAME }
  : {};

const reports = new Sequelize(
  process.env.REPORT_DB,
  process.env.REPORT_USER,
  process.env.REPORT_PASSWORD,
  {
    host: process.env.REPORT_HOST,
    dialect: "mssql",
    dialectOptions: {
      options: {
        requestTimeout: 30000000
      },
    },
  }
);

const vldata = new Sequelize(
  process.env.VL_DB,
  process.env.VL_USER,
  process.env.VL_PASSWORD,
  {
    host: process.env.VL_HOST,
    dialect: "mssql",
    dialectOptions: {
      options: {
        requestTimeout: 30000000,
        ...instanceOption,
      },
    },
  }
);

const eid = new Sequelize(
  process.env.EID_DB,
  process.env.EID_USER,
  process.env.EID_PASSWORD,
  {
    host: process.env.EID_HOST,
    dialect: "mssql",
    dialectOptions: {
      options: {
        requestTimeout: 30000000,
        ...instanceOption,
      },
    },
  }
);


const reportData = new Sequelize(
  process.env.REPORT_DATA_DB,
  process.env.REPORT_DATA_USER,
  process.env.REPORT_DATA_PASSWORD,
  {
    host: process.env.REPORT_DATA_HOST,
    dialect: "mssql",
    dialectOptions: {
      options: {
        requestTimeout: 30000000
      },
    },
  }
);

const covid19 = new Sequelize(
  process.env.COVID_DB,
  process.env.COVID_USER,
  process.env.COVID_PASSWORD,
  {
    host: process.env.COVID_HOST,
    dialect: "mssql",
    dialectOptions: {
      options: {
        requestTimeout: 30000000,
        ...instanceOption,
      },
    },
  }
);

const facilities = new Sequelize(
  process.env.DICT_DB,
  process.env.DICT_USER,
  process.env.DICT_PASSWORD,
  {
    host: process.env.DICT_HOST,
    dialect: "mssql",
    dialectOptions: {
      options: {
        requestTimeout: 30000000,
        ...instanceOption,
      },
    },
  }
);

module.exports = {
  reports: reports,
  vldata: vldata,
  facilities: facilities,
  covid19: covid19,
  reportData: reportData,
  eid: eid
};
