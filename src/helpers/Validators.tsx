export const validateAadharNumber = (text: any) => {
    //Validates the aadhar number
    var regex =  /(^[0-9]{4}[0-9]{4}[0-9]{4}$)|(^[0-9]{4}\s[0-9]{4}\s[0-9]{4}$)|(^[0-9]{4}-[0-9]{4}-[0-9]{4}$)/; // Change this regex based on requirement
    return regex.test(text);
  };
  
  export const validateAbhaNumber = (text: any) => {  //Validates the abha number
    var regex =  (/^\d{2}-\d{4}-\d{4}-\d{4}$/); // Change this regex based on requirement
    return regex.test(text);
  };
  
  export const validatePhone = (text:any) => {
    //Validates the phone number
    var regex =/^[1-9][0-9]{9,13}$/;// Change this regex based on requirement
    return regex.test(text);
  };
  
  
  export const validateEmail = (text: any) => {
    //Validates the email address
    var regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(text);
  };
  export const validateVechle = (text: any) => {
    const regex = /^\d{2}\/\d{4,5}$/;
    return regex.test(text);
  };
  
  export const concilPhone = (text: any) => {
    //Validates the phone number
    var regex = /^[1-9][0-9]{10,13}$/;// Change this regex based on requirement
    return regex.test(text);
  };
  
  export const validateName = (text: any) => {
    //Validates the phone number
    // var regex = /^[a-zA-Z ]+$/; // Change this regex based on requirement
    var regex = /[A-Za-z ]+(((\'|\-|\.)?([A-Za-z_])+))?$/
    return regex.test(text);
  };
  
  export const valiDexcription = (text: any) => {
    //Validates the phone number
    // var regex = /^[a-zA-Z ]+$/; // Change this regex based on requirement
    var regex = /^(.|\s)*[a-zA-Z]+(.|\s)*$/
    return regex.test(text);
  };
  
  
  
  export const validateDoctorClinc = (text: any) => {
    var regex = /[a-zA-z0-9/\\''()]+(((\'|\''(),-|\.)?([A-Za-z])+))?$/
    return regex.test(text);
  };
  
  export const validatePassword = (text: any) => {
    //Validates the phone number
    var regex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/; // Change this regex based on requirement
    return regex.test(text);
  };
  
  export const validatePanCard = (text: any) => {
    //Validates the phone number
    var regex = /^([a-zA-Z]){5}([0-9]){4}([a-zA-Z]){1}?$/; // Change this regex based on requirement
    return regex.test(text);
  };
  export const validateRegistrationNumber = (text: any) => {
    //Validates the RegistrationNumber
    var regex = /[0-9]/g; // Change this regex based on requirement
    return regex.test(text);
  };
  
  export const validateRegistrationYears = (text: any) => {
    //Validates the validateRegistrationYears
    var regex = /^(19[5-9]\d|20[0-4]\d|2050)$/; // Change this regex based on requirement
    return regex.test(text);
  };
  
  export const validateAccountNumber = (text: any) => {
    //Validates the validateRegistrationYears
    var regex = /^[0-9]{9,18}$/; // Change this regex based on requirement
    return regex.test(text);
  };
  
  export const validatePinCode = (text: any) => {
    //Validates the validateRegistrationYears
    var regex = /^[0-9]{0,6}$/; // Change this regex based on requirement
    return regex.test(text);
  };
  
  export const validateIFSCNumber = (text: any) => {
    //Validates the validateRegistrationYears
    var regex = /^[A-Z]{4}0[A-Z0-9]{6}$/; // Change this regex based on requirement
    return regex.test(text);
  };
  export const dateToYmd = (date = new Date(), seprator = '-') => {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();
    return (
      year +
      seprator +
      (month < 10 ? '0' + month : month) +
      seprator +
      (day < 10 ? '0' + day : day)
    );
  };
  
  export const dateTodmY = (date = new Date(), seprator = '-') => {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();
    return (
      (day < 10 ? '0' + day : day) +
      seprator +
      (month < 10 ? '0' + month : month) +
      seprator +
      year
    );
  };
  
  export const dateTomdY = (date = new Date(), seprator = '-') => {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();
    return (
      (month < 10 ? '0' + month : month) +
      seprator +
      (day < 10 ? '0' + day : day) +
      seprator +
      year
    );
  };
  
  
  
  
  
  
  
  