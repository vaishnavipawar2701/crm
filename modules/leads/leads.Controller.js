const LeadsService = require("./leads.service");

class LeadsController {

  static async leadsPage(req, res, next) {

    try {

      const data = await LeadsService.getLeadsPageData();

      res.render("leads/leads", data);

    } catch (error) {

      next(error);

    }

  }

}

module.exports = LeadsController;