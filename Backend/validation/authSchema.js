const Joi = require("joi");

const registerSchema = Joi.object({

    name: Joi.string()
        .min(3)
        .max(30)
        .required(),

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .min(8)
        .max(20)
        .required(),

    phone: Joi.string()
        .allow("")
});

const loginSchema = Joi.object({

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .required()
});


const updateProfileSchema = Joi.object({

    name: Joi.string()
        .min(3)
        .max(30)
        .required(),

    phone: Joi.string()
        .allow(""),

    location: Joi.string()
        .allow("")
});

const changePasswordSchema = Joi.object({

    oldPassword: Joi.string()
        .required(),

    newPassword: Joi.string()
        .min(8)
        .max(20)
        .required()

});

module.exports = {
    registerSchema,
    loginSchema,
    updateProfileSchema,
    changePasswordSchema
};
