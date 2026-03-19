import React, {FC, useEffect} from 'react';
import {View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useFormik} from 'formik';
import {AppStackProps} from '../../../@types';
import {NavigationScreens} from '../../../navigations/NavigationScreens';
import styles from './Support.styles';
import {Header, FloatingTextInput, Button} from './../../../components';
import {SupportValidationSchema} from '../../../helpers/validations';

type SupportScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Support
>;

const Support: FC = () => {
  const navigation = useNavigation<SupportScreenNavigationType>();
  const {t} = useTranslation();

  useEffect(() => {
    let focusListener = navigation.addListener('focus', async () => {});
    return focusListener;
  }, [navigation]);

  const goBack = () => {
    // navigation.goBack();
  };

  const openDrawer = () => {
    navigation.toggleDrawer();
  };

  interface IMyAccountParams {
    purpose: string;
    description: string;
  }

  const initialValues = {
    purpose: '',
    description: '',
  };

  const {values, errors, touched, setFieldValue, handleSubmit, handleChange} =
    useFormik({
      validationSchema: SupportValidationSchema,
      initialValues: initialValues && initialValues,
      onSubmit: async (data: IMyAccountParams) => {
        var formData = {
          purpose: data?.purpose,
          description: data?.description,
        };
      },
    });

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{alignItems: 'center'}}>
        <Header
          headerMain
          onPress={openDrawer}
          headerTitle={t('help_support')}
        />
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{alignItems: 'center'}}>
          <View style={styles.main}>
            <View style={styles.supportTile}>
              <Text style={styles.supportText}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incid idunt ut labore Ut enim ad minim veniam
                Auis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                commodo conDuis aute irure dor in reprehenderit in voluptate
                velit esse cilludolor.
              </Text>
            </View>
            <FloatingTextInput
              style={styles.textInput}
              keyboardType="default"
              label={t('purpose')}
              value={values.purpose}
              error={errors.purpose}
              touched={touched.purpose}
              isRequired
              onChangeText={handleChange('purpose')}
            />
            <FloatingTextInput
              style={styles.textInput}
              value={values?.description}
              keyboardType="default"
              label={t('description')}
              error={errors.description}
              touched={touched.description}
              isRequired
              multiline={true}
              onChangeText={handleChange('description')}
            />
          </View>
        </KeyboardAwareScrollView>
        <View style={styles.bottom}>
          <Button
            onPress={() => {
              handleSubmit();
            }}
            style={styles.btn}
            titleStyle={styles.btnTxt}
            title={t('submit')}
          />
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default Support;
