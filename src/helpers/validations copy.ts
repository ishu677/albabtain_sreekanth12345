import * as Yup from "yup";
import { useTranslation } from "react-i18next";
const { t } = useTranslation();

const SignInValidationSchema = Yup.object().shape({
  email: Yup.string()
    .required(t("val_email_required"))
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      t("val_valid_email")
    ),
  password: Yup.string().required(t("val_password_required")),
});

const ForgotValidationSchema = Yup.object().shape({
  mobile_phone: Yup.string().required(t("val_email_mobile_required")),
  // .matches(
  //   /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  //   "Please enter a valid email"
  // ),
});

const RegisterValidationSchema = Yup.object().shape({
  full_name: Yup.string().required(t("val_full_name_required")),
  email: Yup.string()
    .required(t("val_email_required"))
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      t("val_valid_email")
    ),
  mobile_phone: Yup.string().required(t("val_mobile_no")),
  password: Yup.string()
    .required(t("val_password_required"))
    .matches(
      /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).*$/i,
      t("val_valid_password")
    ),
  // region_code: Yup.string().required("Please select region code"),
});

const ForgotPassValidationSchema = Yup.object().shape({
  email: Yup.string()
    .required(t("val_email_required"))
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      t("val_valid_email")
    ),
});

const ForgotPassPhoneValidationSchema = Yup.object().shape({
  mobile_phone: Yup.string().required(t("val_mobile_no")),
});

const SupportValidationSchema = Yup.object().shape({
  purpose: Yup.string().required(t("val_purpose_required")),
  description: Yup.string().required(t("val_description_required")),
});

const MyAccountValidationSchema = Yup.object().shape({
  full_name: Yup.string().required(t("val_full_name_required")),
  email: Yup.string()
    .required(t("val_email_required"))
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      t("val_valid_email")
    ),
  mobile_phone: Yup.string().required(t("val_mobile_no")),
});

const ContactUsValidationSchema = Yup.object().shape({
  full_name: Yup.string().required(t("val_full_name_required")),
  mobile_phone: Yup.string().required(t("val_mobile_no")),
  email: Yup.string()
    .required(t("val_email_required"))
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      t("val_valid_email")
    ),
});

const ChangePasswordValidationSchema = Yup.object().shape({
  password: Yup.string()
    .required(t("val_required"))
    .matches(
      /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).*$/i,
      t("val_valid_password")
    ),
  confirmPassword: Yup.string()
    .required(t("val_required"))
    .matches(
      /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).*$/i,
      t("val_valid_password")
    )
    .oneOf([Yup.ref("password"), null], t("val_password_same")),
});

const AddNewMapValidationSchema = Yup.object().shape({
  firstname: Yup.string().required("Please enter first name"),
  lastname: Yup.string().required("Please enter last name"),
  email: Yup.string()
    .required("Please enter email address")
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please enter a valid email"
    ),
  region_code: Yup.string().required("Please select country"),
  mobile_phone: Yup.string().required("Please enter mobile number"),
  role: Yup.string().required("Please enter role"),
  level: Yup.string().required("Please select priority"),
  releaseFormSigned: Yup.boolean()
    .nullable()
    .required("Please select release form"),
});

const CreateMarkerValidationSchema = Yup.object().shape({
  markername: Yup.string().required("Please enter name"),
  level: Yup.string().required("Please select priority"),
});

const CreateToDoValidationSchema = Yup.object().shape({
  title: Yup.string().required("Please enter title"),
  duedate: Yup.string().required("Please select due date"),
});

export {
  SignInValidationSchema,
  RegisterValidationSchema,
  ForgotValidationSchema,
  ChangePasswordValidationSchema,
  ForgotPassValidationSchema,
  ForgotPassPhoneValidationSchema,
  SupportValidationSchema,
  MyAccountValidationSchema,
  AddNewMapValidationSchema,
  CreateMarkerValidationSchema,
  CreateToDoValidationSchema,
  ContactUsValidationSchema,
};
