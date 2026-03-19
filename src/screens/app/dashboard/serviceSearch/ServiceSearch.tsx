import React, { FC, useEffect, useState, useRef } from "react";
import { View, FlatList, Text, Image, Pressable, Platform } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  TextView,
  SearchTextInput,
  CommonLoader,
} from "../../../../components";
import { ServiceSearchCard, DeliveryTypeModal, ProductImageModal } from "../templates";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import {
  getProducts,
  getProductsOther,
} from "../../../../services/appServices";
import { cartAction } from "../../../../services/appServices";
import { getCartList } from "../../../../store/slices/commonSlice";
import SortFilterModal from "../../dashboard/templates/SortFilterModal";
import styles from "./ServiceSearch.styles";
import appsFlyer from "react-native-appsflyer";
import { AppEventsLogger } from "react-native-fbsdk-next";
type ServiceSearchScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.ServiceSearch
>;

const ServiceSearch: FC = (props: any) => {
  const navigation = useNavigation<ServiceSearchScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;

  console.log('========================================');
  console.log('🔍 SERVICE SEARCH SCREEN - Initialized');
  console.log('========================================');
  console.log('📥 Received Navigation Params:', JSON.stringify(data, null, 2));
  console.log('📥 serviceData:', JSON.stringify(data?.serviceData, null, 2));
  console.log('📥 serviceData.data:', JSON.stringify(data?.serviceData?.data, null, 2));
  console.log('📥 filterData:', JSON.stringify(data?.filterData, null, 2));
  console.log('========================================');

  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { cartList } = useSelector((state: any) => state?.common);
  const [products, setProducts] = useState<any>([]);

  // Helper function to determine productType from category data
  const getProductTypeFromCategory = (categoryData: any): string => {
    if (!categoryData) return "";
    const categoryId = categoryData.category_id || categoryData.id;
    // Convert to number for comparison to handle both string and number IDs
    const id = Number(categoryId);

    if (id === 2) return "tyre";
    if (id === 3) return "battery";
    if (id === 4) return "lubricant";
    if (id === 39) return "equipment";
    if (id === 48) return "accessories";

    console.warn('⚠️ Unknown category ID:', id, 'for category:', categoryData?.name);
    return "";
  };

  const [productType, setProductType] = useState<string>(
    getProductTypeFromCategory(data?.serviceData?.data)
  );

  const [page, setPageNo] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<any>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [dataLoading, setDataLoading] = useState<boolean>(true);
  const [selectedItem, setSelectedItem] = useState<any>("");
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [showFilterModal, setShowFilterModal] = useState<boolean>(false);
  const [selectedFilterOption, setSelectedFilterOption] = useState<any>("");
  const [showDeliveryTypeModal, setShowDeliveryTypeModal] = useState<boolean>(false);
  const [showProductImageModal, setShowProductImageModal] = useState<boolean>(false);
  const [selectedDeliveryType, setSelectedDeliveryType] = useState<string>("");
  const [qtyVal, setQtyVal] = useState<string>("");
  const [selectedObj, setSelectedObj] = useState<any>("");
  const [selectedProductImage, setSelectedProductImage] = useState<any>("");

  // Update productType when data changes
  useEffect(() => {
    console.log('========================================');
    console.log('🔄 useEffect - Update productType');
    console.log('========================================');
    console.log('📥 Checking data?.serviceData?.data:', !!data?.serviceData?.data);

    if (data?.serviceData?.data) {
      const categoryId = data?.serviceData?.data?.category_id || data?.serviceData?.data?.id;
      const categoryName = data?.serviceData?.data?.name || "";
      console.log('🔍 Category Analysis:', {
        categoryId,
        categoryName,
        hasCategoryId: !!data?.serviceData?.data?.category_id,
        categoryIdValue: data?.serviceData?.data?.category_id,
        hasId: !!data?.serviceData?.data?.id,
        idValue: data?.serviceData?.data?.id,
        fullData: JSON.stringify(data?.serviceData?.data, null, 2)
      });

      const newProductType = getProductTypeFromCategory(data?.serviceData?.data);
      console.log('📦 Calculated productType:', newProductType);
      console.log('📦 Current productType:', productType);
      console.log('📦 Will update:', newProductType && newProductType !== productType);

      if (newProductType) {
        if (newProductType !== productType) {
          console.log('✅ Updating productType from', productType, 'to', newProductType);
          setProductType(newProductType);
          setProducts([]);
          setPageNo(1);
          setDataLoading(true);
        } else {
          console.log('ℹ️ productType unchanged:', newProductType);
        }
      } else {
        console.error('❌ ERROR: Could not determine productType for category:', {
          categoryId,
          categoryName,
          data: JSON.stringify(data?.serviceData?.data, null, 2)
        });
        console.error('❌ This means the category ID does not match any known product type!');
        console.error('❌ Expected IDs: 2 (tyre), 3 (battery), 4 (lubricant), 39 (equipment), 48 (accessories)');
      }
    } else {
      console.warn('⚠️ WARNING: data?.serviceData?.data is missing!');
      console.warn('⚠️ Full data object:', JSON.stringify(data, null, 2));
    }
    console.log('========================================');
  }, [data?.serviceData?.data]);

  useEffect(() => {
    // Only fetch if we have valid productType and data
    if (page > 0 && productType && data?.serviceData?.data) {
      console.log('🚀 Fetching products:', {
        productType,
        page,
        categoryId: data?.serviceData?.data?.id || data?.serviceData?.data?.category_id,
        categoryName: data?.serviceData?.data?.name
      });

      const categoryId = Number(data?.serviceData?.data?.id || data?.serviceData?.data?.category_id);
      if (categoryId === 2) {
        console.log('🚗 Using fetchProducts (for tyres)');
        fetchProducts(searchQuery);
      } else {
        console.log('📦 Using fetchProductsOther (for other categories like lubricants, batteries, etc.)');
        console.log('📦 Product Type:', productType);
        console.log('📦 Category ID:', categoryId);
        fetchProductsOther(searchQuery);
      }
    } else {
      console.log('⏸️ Skipping fetch:', {
        page,
        hasProductType: !!productType,
        productType,
        hasData: !!data?.serviceData?.data,
        categoryId: data?.serviceData?.data?.id || data?.serviceData?.data?.category_id
      });

      // If productType is missing but we have data, try to set it
      if (!productType && data?.serviceData?.data) {
        const calculatedType = getProductTypeFromCategory(data?.serviceData?.data);
        if (calculatedType) {
          console.log('🔧 Auto-setting productType to:', calculatedType);
          setProductType(calculatedType);
          setPageNo(1);
          setDataLoading(true);
        }
      }
    }
  }, [page, searchQuery, productType, data?.serviceData?.data]);

  const fetchProducts = async (search: string) => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      product_type: productType,
      filterData: data?.filterData,
      search: search,
      page: page,
      brands: data?.serviceData?.brands,
      sort_filter: selectedFilterOption,
      // make_id:data?.filterData?.make,
      // modal_id:data?.filterData?.modal,
      // year:data?.filterData?.year

    };
    //debugger;
    // setDataLoading(true);

    // console.log('reqData=>',reqData);

    getProducts(reqData).then((response: any) => {
      // console.log('response=>',response);

      setDataLoading(false);
      if (response.status === true) {
        if (
          response.data &&
          response.data.products &&
          response.data.total_records &&
          response.data.products.length > 0
        ) {
          setTotalRecords(response.data.total_records);
          if (selectedFilterOption == "" || page != 1) {
            setProducts([...products, ...response.data.products]);
          } else {
            setProducts(response.data.products);
          }
          // setProducts(response.data.products);
        } else {
          setProducts([]);
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.data?.msg,
        });
      }
    });
  };

  const fetchProductsOther = async (search: string) => {
    console.log('========================================');
    console.log('🌐 API CALL - fetchProductsOther');
    console.log('========================================');

    if (!productType) {
      console.error('❌ ERROR: ProductType is empty, cannot fetch products');
      console.log('Current productType:', productType);
      setDataLoading(false);
      return;
    }

    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      product_type: productType,
      filterData: data?.filterData,
      search: search,
      page: page,
      brands: data?.serviceData?.brands,
      sort_filter: selectedFilterOption
    };

    console.log('📤 API Request Data:', JSON.stringify(reqData, null, 2));
    console.log('📤 API Request Details:');
    console.log('   - Language:', lang);
    console.log('   - Product Type:', productType);
    console.log('   - Page:', page);
    console.log('   - Search Query:', search);
    console.log('   - Brands:', data?.serviceData?.brands);
    console.log('   - Sort Filter:', selectedFilterOption);
    console.log('   - Filter Data:', JSON.stringify(data?.filterData, null, 2));

    setDataLoading(true);

    console.log('⏳ Calling API: getProductsOther...');
    getProductsOther(reqData).then((response: any) => {
      console.log('========================================');
      console.log('📥 API RESPONSE - getProductsOther');
      console.log('========================================');
      console.log('📥 Full Response:', JSON.stringify(response, null, 2));
      console.log('📥 Response Status:', response?.status);
      console.log('📥 Response Data:', JSON.stringify(response?.data, null, 2));

      if (response?.data) {
        console.log('📥 Products Array:', JSON.stringify(response?.data?.products, null, 2));
        console.log('📥 Products Count:', response?.data?.products?.length || 0);
        console.log('📥 Total Records:', response?.data?.total_records || 0);
      }
      console.log('========================================');
      setDataLoading(false);

      if (response && response.status === true) {
        console.log('✅ API Response Status: SUCCESS');

        if (
          response.data &&
          response.data.products &&
          response.data.total_records &&
          response.data.products.length > 0
        ) {
          console.log('✅ Products Found:', response.data.products.length);
          console.log('✅ Total Records:', response.data.total_records);
          console.log('📦 Setting products in state...');

          setTotalRecords(response.data.total_records);

          if (selectedFilterOption == "" || page != 1) {
            const newProducts = [...products, ...response.data.products];
            console.log('📦 Appending products. Total products in state:', newProducts.length);
            setProducts(newProducts);
          } else {
            console.log('📦 Replacing products. New products count:', response.data.products.length);
            setProducts(response.data.products);
          }

          console.log('✅ Products successfully loaded into state');
        } else {
          console.warn('⚠️ WARNING: API returned success but no products found');
          console.warn('   - Has data:', !!response.data);
          console.warn('   - Has products array:', !!response.data?.products);
          console.warn('   - Products length:', response.data?.products?.length || 0);
          console.warn('   - Has total_records:', !!response.data?.total_records);
          console.warn('   - Total records value:', response.data?.total_records);
          setProducts([]);
        }
      } else {
        console.error('❌ API Response Status: FAILED');
        console.error('   - Status:', response?.status);
        console.error('   - Error Message:', response?.data?.msg || response?.msg);
        console.error('   - Full Error Response:', JSON.stringify(response, null, 2));

        setProducts([]);
        Toast.show({
          type: "error",
          text2: response?.data?.msg || response?.msg || "Failed to load products",
        });
      }

      console.log('========================================');
    }).catch((error: any) => {
      console.error('========================================');
      console.error('❌ API CALL ERROR - getProductsOther');
      console.error('========================================');
      console.error('Error:', error);
      console.error('Error Message:', error?.message);
      console.error('Error Response:', error?.response);
      console.error('========================================');

      setDataLoading(false);
      setProducts([]);
      Toast.show({
        type: "error",
        text2: "Failed to fetch products. Please try again.",
      });
    });
  };

  const onChangeSearchText = async (search: string) => {
    setSelectedFilterOption("");
    setProducts([]);
    setPageNo(1);
    setSearchQuery(search);
    // if (search.trim() != "" && search.length > 2) {
    //   setProducts([]);
    //   setPageNo(1);
    //   // if (data?.serviceData?.data?.id == 2) {
    //   //   fetchProducts(search);
    //   // } else {
    //   //   fetchProductsOther(search);
    //   // }
    // } else if (search.trim() == "") {
    //   setProducts([]);
    //   //  let search = "";
    //   setPageNo(1);
    //   //fetchProducts(search);
    //   // if (data?.serviceData?.data?.id == 2) {
    //   //   fetchProducts(search);
    //   // } else {
    //   //   fetchProductsOther(search);
    //   // }
    // }
  };

  const handleLoadMore = () => {
    let totalPages = 0;
    if (totalRecords > 0) {
      totalPages = Math.ceil(totalRecords / 12);
    }
    if (!dataLoading && page < totalPages) {
      setPageNo(page + 1);
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  const handleFilter = () => {
    navigation.navigate(NavigationScreens.ServiceFilter);
  };

  const handleCart = async (item: any, quantity: number) => {
    setSelectedItem(item?.id);
    setLoading(true);
    let formData: any = {};
    let isExist =
      cartList &&
      cartList.data &&
      cartList.data.cart_products &&
      cartList.data.cart_products.some((obj: any) => obj?.id === item?.id);
    if (isExist) {
      formData = {
        fld_action_type: 1,
        product_id: item?.id,
        qty: quantity,
        delivery_type: item?.delivery_type == 3 ? selectedDeliveryType : item?.delivery_type,
        userDevice: Platform.OS == 'android' ? "Android" : "Ios"
      };
    } else {
      formData = {
        fld_action_type: 0,
        product_id: item?.id,
        qty: quantity,
        delivery_type: item?.delivery_type == 3 ? selectedDeliveryType : item?.delivery_type,
        userDevice: Platform.OS == 'android' ? "Android" : "Ios"
      };
    }
    // console.log('formData--->',formData);
    const lang = await AsyncStorage.getItem("@Language");
    cartAction(formData, lang).then((response) => {
      console.log('cartAction==>', response);

      setLoading(false);
      if (response.status === true) {

        dispatch(getCartList(lang));
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: response?.msg,
        });
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  // const onPressItem = (item: any) => {
  //   if (item) {
  //     navigation.navigate(NavigationScreens.Branches, {
  //       type: "services",
  //     });
  //   }
  // };

  const onAddToCart = async (id: any) => {
    try {
      await appsFlyer.logEvent("add_to_cart", {
        product_id: id, // ✅ small fix: rename to product_id (remove extra "_id")
      });
      AppEventsLogger.logEvent('fb_mobile_add_to_cart', {
        fb_content_id: id,
      });
      console.log("AppsFlyer event logged: add_to_cart with ID:", id);
    } catch (error) {
      console.error("AppsFlyer event error:", error);
    }
  };


  const onCartAction = () => {
    navigation.navigate(NavigationScreens.Cart);
  };
  const _renderItem = (item: any) => {
    return (
      <ServiceSearchCard
        item={item}
        handleSubmit={async (item: any, qty: any) => {
          await onAddToCart(item?.id)
          if (item?.delivery_type == "3") {
            setSelectedObj(item);
            setQtyVal(qty);
            setShowDeliveryTypeModal(true);
          } else {
            handleCart(item, qty)
          }
        }}
        type={data?.filterData?.product_type}
        loading={loading}
        selectedItem={selectedItem}
        onImagePress={() => {
          setSelectedProductImage(item?.default_image);
          setShowProductImageModal(!showProductImageModal);
        }}
      />
    );
  };

  // Log products state changes
  useEffect(() => {
    console.log('========================================');
    console.log('📊 PRODUCTS STATE UPDATE');
    console.log('========================================');
    console.log('📦 Products in state:', products.length);
    console.log('📦 Products array:', JSON.stringify(products, null, 2));
    console.log('📦 Total Records:', totalRecords);
    console.log('📦 Data Loading:', dataLoading);
    console.log('========================================');
  }, [products, totalRecords, dataLoading]);

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={data?.serviceData?.data?.value}
        onPress={goBack}
        isCart={true}
        onPressRight={onCartAction}
      />
      <View style={styles.tileHeading}>
        <SearchTextInput
          searchTileStyle={styles.search}
          placholderText={t("search_by_sku_brand").slice(0, 38)}
          //rightIcon={Images.filter_icon}
          leftIcon={Images.search_icon}
          onPressRight={handleFilter}
          onChangeText={onChangeSearchText}
          value={searchQuery}
        />
        <Pressable
          onPress={() => {
            setShowFilterModal(true);
          }}
          style={styles.filterView}>
          <Image source={Images.filter} style={styles.filterImage} />
        </Pressable>
      </View>
      {(() => {
        console.log('========================================');
        console.log('🎨 UI RENDER - Products Display');
        console.log('========================================');
        console.log('📦 Products length:', products?.length || 0);
        console.log('📦 Has products:', !!(products && products.length > 0));
        console.log('📦 Data loading:', dataLoading);
        console.log('📦 Will show empty view:', !(products && products.length > 0) && !dataLoading);
        console.log('========================================');

        if (products && products.length > 0) {
          return (
            <View style={styles.listView}>
              <FlatList
                // style={styles.list}
                contentContainerStyle={styles.serviceList}
                numColumns={2}
                data={products}
                renderItem={({ item }) => _renderItem(item)}
                keyExtractor={(item, index) => index.toString()}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.2}
              />
            </View>
          );
        } else if (dataLoading) {
          return null;
        } else {
          return (
            <View style={styles.emptyView}>
              <Text style={styles.emptyText}>{t("no_data_found")}</Text>
            </View>
          );
        }
      })()}
      <CommonLoader loading={dataLoading} />
      <SortFilterModal
        isModalVisible={showFilterModal}
        handleClose={() => {
          setShowFilterModal(false)
        }}
        handleApply={() => {
          // fetchProductsOther()
          setSearchQuery("");
          setPageNo(1);
          setProducts([]);
          if (data?.serviceData?.data?.id == 2) {
            //  debugger;
            fetchProducts(searchQuery);
          } else {
            //  debugger;
            fetchProductsOther(searchQuery);
          }
          setShowFilterModal(false)
        }}
        onPress={(val: any) => {
          setSelectedFilterOption(val)
        }}
        selectedFilterItem={selectedFilterOption}
      />

      <DeliveryTypeModal
        isModalVisible={showDeliveryTypeModal}
        handleDeliveryType={() => {
          setShowDeliveryTypeModal(false);
          handleCart(selectedObj, qtyVal);
        }}
        handleClose={() => {
          setShowDeliveryTypeModal(false);
        }}
        onPress={(val) => {
          setSelectedDeliveryType(val);
        }}
        selectedDeliveyItem={selectedDeliveryType}
      />

      <ProductImageModal
        isModalVisible={showProductImageModal}
        handleClose={() => {
          setShowProductImageModal(false);
        }}
        selectedProductImage={selectedProductImage}
      />
    </View>
  );
};

export default ServiceSearch;
