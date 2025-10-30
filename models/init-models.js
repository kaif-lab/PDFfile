var DataTypes = require("sequelize").DataTypes;
var _tbl_audit_bin_setting = require("./Setting/IPC Setting/tbl_audit_bin_setting");

var _tbl_bin_batches = require("./Setting/IPC Setting/tbl_bin_batches");

var _tbl_cubicle_bin_setting = require("./Setting/IPC Setting/tbl_cubicle_bin_setting");

function initModels(sequelize) {
  var tbl_audit_bin_setting = _tbl_audit_bin_setting(sequelize, DataTypes);

  var tbl_bin_batches = _tbl_bin_batches(sequelize, DataTypes);

  var tbl_cubicle_bin_setting = _tbl_cubicle_bin_setting(sequelize, DataTypes);

  return {
    tbl_audit_bin_setting,

    tbl_bin_batches,

    tbl_cubicle_bin_setting,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
