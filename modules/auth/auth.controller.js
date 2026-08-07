const AuthService = require("./auth.service");


class AuthController {


    static async loginPage(req, res, next) {

        try {

            const data = await AuthService.getLoginPageData();

            res.render("auth/login", data);

        } catch (error) {

            next(error);

        }

    }



    static async login(req, res, next) {

        try {

            const { email, password } = req.body;


            if(email && password){

                return res.redirect("/dashboard");

            }


            res.render("auth/login", {
                error:"Invalid email or password"
            });


        } catch(error){

            next(error);

        }

    }


}


module.exports = AuthController;