const DashboardService = require("./dashboard.service");

class DashboardController {

    static async dashboardPage(req, res, next) {
        try {

            const dashboardData =
                await DashboardService.getDashboardData();

            res.render("dashboard/dashboard", {
                dashboardData
            });

        } catch (error) {
            next(error);
        }
    }

}

module.exports = DashboardController;