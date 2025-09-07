import 'react-native-gesture-handler';
import * as React from 'react';
import { Image, Text, Pressable } from 'react-native';
import { DefaultTheme, NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import GradientBackground from './components/GradientBackground';
import { PALETTE, mix } from './theme/colors';

import HomeScreen from './screens/HomeScreen';
import TextbookScreen from './screens/TextbookScreen';
import MCQScreen from './screens/mcq/MCQScreen';
import MCQSetupScreen from './screens/mcq/MCQSetupScreen';
import MCQQuizScreen from './screens/mcq/MCQQuizScreen';
import TopicListScreen from './screens/textbook/TopicListScreen';
import TopicDetailScreen from './screens/textbook/TopicDetailScreen';

import ProfileScreen from './screens/hamburger/ProfileScreen';
import SettingsScreen from './screens/hamburger/SettingsScreen';
import AboutScreen from './screens/hamburger/AboutScreen';
import FeedbackScreen from './screens/hamburger/FeedbackScreen';
import LegalScreen from './screens/hamburger/LegalScreen';
import SubscriptionScreen from './screens/hamburger/SubscriptionScreen';

import PortfolioScreen from './screens/PortfolioScreen';
import ACATFormScreen from './screens/portfolio/ACATFormScreen';
import DOPSFormScreen from './screens/portfolio/DOPSFormScreen';
import MiniCEXFormScreen from './screens/portfolio/MiniCEXFormScreen';
import CbDFormScreen from './screens/portfolio/CbDFormScreen';
import MSFFormScreen from './screens/portfolio/MSFFormScreen';
import ReflectionFormScreen from './screens/portfolio/ReflectionFormScreen';
import InterestingCaseFormScreen from './screens/portfolio/InterestingCaseFormScreen';

import { MaterialCommunityIcons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

/** Title */
const MedZapTitle = () => (
  <Text style={{ fontSize: 18, fontWeight: '800' }}>
    <Text style={{ color: '#E11D48' }}>Med</Text>
    <Text> </Text>
    <Text style={{ color: '#EAB308' }}>Zap</Text>
  </Text>
);

/** Theme */
const UI_TINT = mix(PALETTE.teal2, '#FFFFFF', 0.9);
const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: 'transparent',
    card: 'transparent',
    border: 'transparent',
    text: PALETTE.text,
    primary: PALETTE.teal2,
  },
};

/** Shared header styling — now transparent */
const sharedHeaderBase = {
  headerTitleAlign: 'center',
  headerTintColor: PALETTE.text,
  headerStyle: { backgroundColor: 'transparent' },
  headerShadowVisible: false,
  // Only set status bar props when not in Expo Go (needs Info.plist)
  ...(Constants?.appOwnership === 'expo' ? {} : {
    statusBarStyle: 'dark',
    statusBarTranslucent: true,
    statusBarColor: 'transparent',
  }),
};

/** Helper: go to Home tab’s Home screen */
const backToHome = (navigation) => {
  const root = navigation.getParent?.('RootDrawer');
  root?.navigate('MedZap (Tabs)', {
    screen: 'MedZap',
    params: { screen: 'Home' },
  });
};

/** Default header (menu on left, profile on right) */
const withHeaderButtons = (navigation, extra = {}) => ({
  ...sharedHeaderBase,
  headerLeft: () => (
    <Ionicons
      name="menu"
      size={28}
      style={{ marginLeft: 20 }}
      color={PALETTE.text}
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
      accessibilityRole="button"
      accessibilityLabel="Open menu"
    />
  ),
  headerRight: () => (
    <Ionicons
      name="person-circle-outline"
      size={28}
      style={{ marginRight: 20 }}
      color={PALETTE.text}
      onPress={() => navigation.getParent('RootDrawer')?.navigate('Profile')}
      accessibilityRole="button"
      accessibilityLabel="Profile"
    />
  ),
  headerLeftContainerStyle:  { paddingLeft: 12,  minWidth: 52 },
  headerRightContainerStyle: { paddingRight: 12, minWidth: 52 },
  headerTitleStyle: { fontSize: 18, fontWeight: '800' },
  ...extra,
});

/** Header for hamburger pages (Back-to-Home on left) */
const withBackToHomeHeader = (navigation, extra = {}) => ({
  ...sharedHeaderBase,
  headerLeft: () => (
    <Pressable
      onPress={() => backToHome(navigation)}
      hitSlop={10}
      style={{ paddingHorizontal: 12 }}
      accessibilityRole="button"
      accessibilityLabel="Back to Home"
    >
      <Ionicons name="arrow-back" size={24} color={PALETTE.text} />
    </Pressable>
  ),
  headerRight: () => (
    <Ionicons
      name="person-circle-outline"
      size={28}
      style={{ marginRight: 20 }}
      color={PALETTE.text}
      onPress={() => navigation.getParent('RootDrawer')?.navigate('Profile')}
      accessibilityRole="button"
      accessibilityLabel="Profile"
    />
  ),
  headerLeftContainerStyle:  { paddingLeft: 12,  minWidth: 52 },
  headerRightContainerStyle: { paddingRight: 12, minWidth: 52 },
  headerTitleStyle: { fontSize: 18, fontWeight: '800' },
  ...extra,
});

/** Tab icons */
const tabIconFor = (route) => ({ focused, size, color }) => {
  if (route.name === 'MCQs') {
    return (
      <MaterialCommunityIcons
        name={focused ? 'lightbulb-on' : 'lightbulb-on-outline'}
        size={size}
        color={color}
      />
    );
  }
  let name = 'ellipse';
  if (route.name === 'MedZap') name = focused ? 'home' : 'home-outline';
  else if (route.name === 'Textbook') name = focused ? 'book' : 'book-outline';
  else if (route.name === 'Portfolio') name = focused ? 'briefcase' : 'briefcase-outline';
  return <Ionicons name={name} size={size} color={color} />;
};

/** Stacks */
function HomeStack() {
  return (
    <Stack.Navigator
      sceneContainerStyle={{ backgroundColor: 'transparent' }}
      screenOptions={({ navigation }) => withHeaderButtons(navigation, { headerTitle: () => <MedZapTitle /> })}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
    </Stack.Navigator>
  );
}

function TextbookStack() {
  const backLeft = (navigation) => (
    <Pressable
      onPress={() => navigation.goBack()}
      hitSlop={10}
      style={{ paddingHorizontal: 12 }}
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <Ionicons name="arrow-back" size={24} color={PALETTE.text} />
    </Pressable>
  );

  return (
    <Stack.Navigator
      sceneContainerStyle={{ backgroundColor: 'transparent' }}
      screenOptions={({ navigation }) => withHeaderButtons(navigation, { headerTitle: 'Textbook' })}
    >
      <Stack.Screen
        name="TextbookHome"
        component={TextbookScreen}
        options={{ headerTitle: 'Textbook' }}
      />

      <Stack.Screen
        name="TopicList"
        component={TopicListScreen}
        options={({ route, navigation }) => ({
          ...withHeaderButtons(navigation, {
            headerTitle: route.params?.specialty ?? 'Topics',
          }),
          headerLeft: () => backLeft(navigation),
        })}
      />

      <Stack.Screen
        name="TopicDetail"
        component={TopicDetailScreen}
        options={({ route, navigation }) => ({
          ...withHeaderButtons(navigation, {
            headerTitle: route.params?.topic?.name ?? 'Topic',
          }),
          headerLeft: () => backLeft(navigation),
        })}
      />
    </Stack.Navigator>
  );
}

function PortfolioStack() {
  const backLeft = (navigation) => (
    <Pressable
      onPress={() => navigation.goBack()}
      hitSlop={10}
      style={{ paddingHorizontal: 12 }}
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <Ionicons name="arrow-back" size={24} color={PALETTE.text} />
    </Pressable>
  );

  return (
    <Stack.Navigator
      sceneContainerStyle={{ backgroundColor: 'transparent' }}
      screenOptions={({ navigation }) => withHeaderButtons(navigation, { headerTitle: 'Portfolio' })}
    >
      <Stack.Screen name="PortfolioHome" component={PortfolioScreen} options={{ headerTitle: 'Portfolio' }} />

      <Stack.Screen
        name="ACATForm"
        component={ACATFormScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'New ACAT' }),
          headerLeft: () => backLeft(navigation),
        })}
      />

      <Stack.Screen
        name="DOPSForm"
        component={DOPSFormScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'DOPS' }),
          headerLeft: () => backLeft(navigation),
        })}
      />

      <Stack.Screen
        name="MiniCEXForm"
        component={MiniCEXFormScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'Mini-CEX' }),
          headerLeft: () => backLeft(navigation),
        })}
      />

      <Stack.Screen
        name="CbDForm"
        component={CbDFormScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'CbD' }),
          headerLeft: () => backLeft(navigation),
        })}
      />

      <Stack.Screen
        name="MSFForm"
        component={MSFFormScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'MSF' }),
          headerLeft: () => backLeft(navigation),
        })}
      />

      <Stack.Screen
        name="ReflectionForm"
        component={ReflectionFormScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'Reflection' }),
          headerLeft: () => backLeft(navigation),
        })}
      />

      <Stack.Screen
        name="InterestingCaseForm"
        component={InterestingCaseFormScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'Interesting Case' }),
          headerLeft: () => backLeft(navigation),
        })}
      />
    </Stack.Navigator>
  );
}

/** Hamburger (Drawer) pages should show Back-to-Home instead of the hamburger */
const makeHamburgerStack = (Component, title, innerName) => {
  const Wrapped = function Wrapped() {
    return (
      <Stack.Navigator
        sceneContainerStyle={{ backgroundColor: 'transparent' }}
        screenOptions={({ navigation }) => withBackToHomeHeader(navigation, { headerTitle: title })}
      >
        <Stack.Screen name={innerName} component={Component} />
      </Stack.Navigator>
    );
  };
  Wrapped.displayName = `${innerName}Stack`;
  return Wrapped;
};

const ProfileStack       = makeHamburgerStack(ProfileScreen,      'Profile',             'ProfilePage');
const SubscriptionStack  = makeHamburgerStack(SubscriptionScreen, 'Manage Subscription', 'SubscriptionPage');
const SettingsStack      = makeHamburgerStack(SettingsScreen,     'Settings',            'SettingsPage');
const AboutStack         = makeHamburgerStack(AboutScreen,        'About',               'AboutPage');
const FeedbackStack      = makeHamburgerStack(FeedbackScreen,     'Feedback',            'FeedbackPage');
const LegalStack         = makeHamburgerStack(LegalScreen,        'Legal',               'LegalPage');

function MCQStack() {
  const backLeft = (navigation) => (
    <Pressable
      onPress={() => navigation.goBack()}
      hitSlop={10}
      style={{ paddingHorizontal: 12 }}
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <Ionicons name="arrow-back" size={24} color={PALETTE.text} />
    </Pressable>
  );

  return (
    <Stack.Navigator
      sceneContainerStyle={{ backgroundColor: 'transparent' }}
      screenOptions={({ navigation }) => withHeaderButtons(navigation, { headerTitle: 'MCQs' })}
    >
      <Stack.Screen name="MCQHome" component={MCQScreen} options={{ headerTitle: 'MCQs' }} />
      <Stack.Screen
        name="MCQSetup"
        component={MCQSetupScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'Quiz setup' }),
          headerLeft: () => backLeft(navigation),
        })}
      />
      <Stack.Screen
        name="MCQQuiz"
        component={MCQQuizScreen}
        options={({ navigation }) => ({
          ...withHeaderButtons(navigation, { headerTitle: 'Quiz' }),
          headerLeft: () => backLeft(navigation),
        })}
      />
    </Stack.Navigator>
  );
}

/** Tabs */
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: PALETTE.teal2,
        tabBarInactiveTintColor: PALETTE.muted,
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#000000', borderTopWidth: 2 },
        tabBarIcon: tabIconFor(route),
      })}
    >
      <Tab.Screen name="MedZap" component={HomeStack} />
      <Tab.Screen name="Portfolio" component={PortfolioStack} />
      <Tab.Screen name="Textbook" component={TextbookStack} />
      <Tab.Screen name="MCQs" component={MCQStack} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <GradientBackground>
        <StatusBar style="dark" translucent backgroundColor="transparent" />
        <NavigationContainer theme={AppTheme}>
          <Drawer.Navigator
            id="RootDrawer"
            sceneContainerStyle={{ backgroundColor: 'transparent' }}
            screenOptions={{ headerShown: false }}
          >
          <Drawer.Screen
            name="MedZap (Tabs)"
            component={Tabs}
            options={{ headerShown: false, drawerItemStyle: { display: 'none' } }}
          />

          {/* Drawer pages */}
          <Drawer.Screen
            name="Profile"
            component={ProfileStack}
            options={{
              headerShown: false,
              drawerIcon: ({ size, color }) => <Ionicons name="person-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="Manage Subscription"
            component={SubscriptionStack}
            options={{
              headerShown: false,
              drawerIcon: ({ size, color }) => <Ionicons name="card-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="Settings"
            component={SettingsStack}
            options={{
              headerShown: false,
              drawerIcon: ({ size, color }) => <Ionicons name="settings-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="About"
            component={AboutStack}
            options={{
              headerShown: false,
              drawerIcon: ({ size, color }) => <Ionicons name="information-circle-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="Feedback"
            component={FeedbackStack}
            options={{
              headerShown: false,
              drawerIcon: ({ size, color }) => <Ionicons name="chatbox-ellipses-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="Legal"
            component={LegalStack}
            options={{
              headerShown: false,
              drawerIcon: ({ size, color }) => <Ionicons name="shield-checkmark-outline" size={size} color={color} />,
            }}
          />
        </Drawer.Navigator>
        </NavigationContainer>
      </GradientBackground>
    </SafeAreaProvider>
  );
}
