const { Customer } = require("../../models");

class CustomerService {

    static async getCustomers() {

        return await Customer.findAll({
            order: [["id", "DESC"]]
        });

    }

}

module.exports = CustomerService;