const CustomerService = require("./customer.service");

class CustomerController {

    static async customerPage(req, res, next) {
        try {

            const customers = await CustomerService.getCustomers();

            res.render("customer/index", {
                customers
            });

        } catch (error) {
            next(error);
        }
    }

}

module.exports = CustomerController;