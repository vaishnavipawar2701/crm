const quotationService = require("./quotation.service");

class quotationController {

  static async quotationPage(req, res, next) {

    try {

      const data = await quotationService.getquotationPageData();

      res.render("quotation/quotation", data);

    } catch (error) {

      next(error);

    }

  }

}

module.exports = quotationController;