export type AuthStackProps = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  PasswordSuccess: SuccessProps;
  VerifyOTP: VerifyOTPProps;
  NewPassword: NewPasswordProps;
  ForgetPassword: undefined;
  Terms: undefined;
  Faqs: undefined;
};

export type AppStackProps = {
  Home: undefined;
  ChangeLanguage: undefined;
  Account: undefined;
  Bookings: undefined;
  Support: undefined;
  Promotions: undefined;
  Notifications: undefined;
  Cart: undefined;
  Branches: BranchesProps;
  Services: undefined;
  ServiceDetails: ServiceDetailsProps;
  Products: undefined;
  ServiceType: ServiceTypeProps;
  TyreSearch: TyreSearchProps;
  ServiceSearch: ServiceSearchProps;
  ServiceFilter: undefined;
  TimeSlot: TimeSlotProps;
  Booking: BookingProps;
  Coupons: CouponsProps;
  AddAddress: addAddressProps;
  Success: undefined;
  Payment: PaymentProps;
  ChatList: undefined;
  NewChat: ChatProps;
  OrderDetail: OrderDetailProps;
  CancelOrder: CancelOrderProps;
  Refund: RefundProps;
  SuccessRefund: undefined;
  MyAccount: undefined;
  ContactUs: undefined;
  Term: undefined;
  PrivacyPolicy: undefined;
  Faq: undefined;
  AddressList: undefined;
  Refer: undefined;
  MyWallet: undefined;
  Location: LocationProps;
  PaymentProcessing: PaymentProcessingProps;
  UpdateMobile: undefined;
  VerifyAppOTP: VerifyAppOTPProps;
  TrackOrder: TrackOrderProps;
  OrderTrackStep: OrderTrackStepProps;
  LiveChat: undefined;
  rewardsHistory: undefined;
  rewardsSystem: undefined;
  MyPoints: undefined;
  ReferAFriend: undefined;
  MembershipPrivileges: undefined;
  MembershipPrivilegesHistory: undefined;
  RedeemNow: undefined;
  MembershipPrivilegesDeatils: undefined;
  GlobalHomeSearch: undefined;
  MyOrder: undefined;
  VehicleList: undefined;
  AddVehicle: undefined;
  MyOrderVehicleList: undefined;
};

interface PaymentProcessingProps {
  url: string;
  selectedBranch: any;
  deliveryType: any;
  totalAmount: any;
  addressId: any;
  selectedDate: any;
  selectedSlot: any;
}

interface VerifyOTPProps {
  data: any;
  type: string;
}
interface NewPasswordProps {
  token: string;
}
interface SuccessProps {
  data: any;
}
interface OrderTrackStepProps {
  data: any;
}
interface ChatProps {
  orderID: any;
  serviceStationID: any;
}
interface addAddressProps {
  data: any;
}
interface TrackOrderProps {
  data: any;
}

interface LoginProps {
  type: string;
}
interface BranchesProps {
  type: string;
  deliveryType: any;
}
interface ServiceDetailsProps {
  serviceData: any;
}
interface ServiceTypeProps {
  serviceType: any;
}
interface TyreSearchProps {
  serviceData: any;
}
interface ServiceSearchProps {
  serviceData: any;
  filterData: any;
}
interface OrderDetailProps {
  type: string;
  data: any;
}
interface TimeSlotProps {
  selectedBranch: any;
  deliveryType: any;
  branchId: any;
}
interface BookingProps {
  data: any;
  selectedBranch: any;
  deliveryType: any;
}
interface PaymentProps {
  selectedBranch: any;
  deliveryType: any;
  totalAmount: any;
  addressId: any;
  selectedDate: any;
  selectedSlot: any;
  reviewData: any;
  promoCode: any;
}
interface CancelOrderProps {
  orderData: any;
}
interface RefundProps {
  data: any;
}
interface VerifyAppOTPProps {
  data: any;
  type: string;
}
interface LocationProps {
  setHandleAddress: (address: any, placeId: any, location: any) => void;
}

interface CouponsProps {
  setHandleCoupon: (coupon: any) => void;
}
