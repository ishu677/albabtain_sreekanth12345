// App Base url
// live url
// const BASE_URL = "https://st.albabtainauto.com/api/mobile/v1/"; 
const BASE_URL = "https://node1.babtain.com/api/mobile/v1/";
const sslPinning = "sha256/47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=" 
const encrypt_decryptKey = 'nZr4u7x!A%D*G-Ka'
// testing url
// const BASE_URL = "https://testing.albabtainauto.com/api/mobile/v1/"; 
// #PRODUCTION 


const Endpoints = {
  // Auth Api End Points
  SIGN_IN: "login",
  SIGN_UP: "registration",
  VERIFY_OTP: "verify",
  RESEND_OTP: "resent-otp",
  FORGOT_PASSWORD: "forgot-password",
  UPDATE_PASSWORD: "update-password",
  UPDATEAADRESS:'update-address-status',
  //Common Api End Points
  VEHICLE_TYPES: "vehicle-types",
  GET_CITIES: "get-city",
  GET_STATES: "states",
  GET_STATES_REGISTER:'get-state',
  hanldePlateNumbe:`vehicle_registration`,
  ADD_VEHICLE:"add-vehicle",
  MyOrderList:'vehicleOrder',
  GET_CITY_REGISTER: "get-area",
  MyGlobalList:'global-search',
  //Home Api End points
  GET_CATEGORIES: "categories",
 // GET_SERVICES: "services",
  GET_SERVICES: "service_categories",
  CATEGORIES_BRANDS: "category-brands",
  APP_INFO: "app-info",
  TYRE_WIDTH: "all-tyre-width",
  TYRE_HEIGHT: "all-tyre-height",
  RIM_SIZE: "all-tyre-rim-size",
  MAKE: "make",
  MODAL: "model",
  YEAR: "year",
  GET_PRODUCTS: "products",
  CART_ADD_UPDATE: "cart_add_update",
  CART: "cart",
  CHECKOUT_REVIEW: "checkout_review",
  GET_BRANCHES: "branches",
  GET_TIME_SLOTS: "timeslots",
  ORDER_PLACE: "order_place",
  APPLY_COUPON: "applyCoupon",
  COUPON_LIST: "listCoupon",
  PROMOTION_FOR_NEW_USER: "new-user-promotion-popup",
  NOTIFICATIONS: "notifications",
  // Account Api End Points
  GET_USER_PROFILE: "profile",
  UPDATE_PROFILE: "update-profile",
  CONTACT_US: "contact-us",
  PAGE_DATA: "page-data",
  FAQ_CATEGORY: "faq-category",
  ADD_ADDRESS: "add-address",
  EDIT_ADDRESS: "update-address",
  DELETE_ADDRESS: "delete-address",
  GET_ADDRESSES: "addresses",
  FAQ: "faqs",
  FAQ_SEARCH_UPDATE: "faqs-search-update",
  CHANGE_MOBILE_NO: "change-mobile-no",
  VERIFY_NEW_MOBILE_NO: "verify-new-mobile-no",
  WALLET_HISTORY: "wallet-history",
  UPDATE_F_SIGNATURE: "update-user-fsignature",
  LOGIN_F_SIGNATURE: "login-user-fsignature",

  //My bookings Api End Points
  ORDER_LIST: "order_list",
  ORDER_DETAILS: "orderDetails",
  GET_CANCEL_REASONS: "cancel-reasons",
  CANCEL_ORDER: "cancel-order",
  TRACK_ORDER: "order-track",
  step_tracker: (lng: any, orderId: any) =>`tracking?lang=${lng}&order_id=${orderId}`,
  rating_submit: (lng: any) => `rating?lang=${lng}`,
  notify_submit:(lng: any) => `notify_me?lang=${lng}`,
  promo_data: (lng: any) => `banners?lang=${lng}`,
  GIFT_CARD: "giftcard",

  //Messaging Api End Points
  GET_CHAT_LIST: "http://albabtainauto.com:4001/api/chat/user-list",
  GET_CURRENT_CHAT: "",

  serviceslist: (lng: any) => `serviceslist?lang=${lng}`,
  ATTACH_IMAGE: `search_enquiry`,
  contactusServices: `contactus_services`,
  uploadImageChat: `https://albabtainauto.com:4001/api/chat/chat-upload`,
  accountDelete: `delete-user`,
  CHECK_TIME_SLOTS:'check_slots?lang=en',
  vehiclesList:'vehicles',
  deleteVehicle:'delete-vehicle',
  reschedule:'reschedule-order',
  Send_Gift: 'save-gift',
  My_Gift: 'my-gift'
};

export { BASE_URL, Endpoints,encrypt_decryptKey };
