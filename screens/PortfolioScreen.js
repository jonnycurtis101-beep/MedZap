import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PALETTE } from '../theme/colors';
import PortfolioRow from '../components/ui/PortfolioRow';

export default function PortfolioScreen({ navigation }) {
  const go = useCallback(
    (type) => {
      if (type === 'acat')            return navigation.navigate('ACATForm');
      if (type === 'dops')            return navigation.navigate('DOPSForm');
      if (type === 'mini-cex')        return navigation.navigate('MiniCEXForm');
      if (type === 'cbd')             return navigation.navigate('CbDForm');
      if (type === 'msf')             return navigation.navigate('MSFForm');
      if (type === 'reflection' || type === 'reflection-wba') return navigation.navigate('ReflectionForm');
      if (type === 'case')            return navigation.navigate('InterestingCaseForm');
      // leave other items for future
    },
    [navigation]
  );

  return (
    <SafeAreaView edges={['left','right']} style={{ flex: 1, backgroundColor: 'transparent' }}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Quick actions */}
        <PortfolioRow icon="folder-open-outline" iconColor="#2563EB" label="View portfolio" onPress={() => {}} />

        {/* Work-Based Assessments */}
        <Text style={styles.section}>Work-Based Assessments</Text>
        <PortfolioRow icon="chatbubbles-outline" iconColor="#7C3AED" label="CBD (Case-Based Discussion)" sub="Specialty-level case discussion linked to CiPs" onPress={() => go('cbd')} />
        <PortfolioRow icon="pulse-outline"     iconColor="#0FA39A" label="Mini-CEX" sub="Observed clinical encounter; specialty-focused" onPress={() => go('mini-cex')} />
        <PortfolioRow icon="construct-outline" iconColor="#F59E0B" label="DOPS" sub="Directly observed procedural skills" onPress={() => go('dops')} />
        <PortfolioRow icon="flash-outline"     iconColor="#E11D48" label="ACAT" sub="Assessment during acute/general take" onPress={() => go('acat')} />
        <PortfolioRow icon="people-circle-outline" iconColor="#4F46E5" label="MSF" sub="Multisource feedback" onPress={() => go('msf')} />
        <PortfolioRow icon="document-text-outline" iconColor="#DB2777" label="Reflection" sub="Structured reflective practice entry" onPress={() => go('reflection-wba')} />

        {/* Additional Evidence */}
        <Text style={styles.section}>Additional Evidence</Text>
        <PortfolioRow icon="medkit-outline"      iconColor="#10B981" label="Specialty DOPS / Competency Sign-off" sub="e.g. Endoscopy, Echo, Bronchoscopy" onPress={() => {}} />
        <PortfolioRow icon="analytics-outline"   iconColor="#F59E0B" label="Audit / QIP" sub="Quality improvement or audit project" onPress={() => {}} />
        <PortfolioRow icon="school-outline"      iconColor="#EAB308" label="Teaching" sub="Sessions delivered; TO/feedback; reflection" onPress={() => {}} />
        <PortfolioRow icon="flask-outline"       iconColor="#D946EF" label="Research" sub="Projects, presentations, publications" onPress={() => {}} />
        <PortfolioRow icon="briefcase-outline"  iconColor="#334155" label="Leadership & Management" sub="Roles, courses, reflections" onPress={() => {}} />
        <PortfolioRow icon="happy-outline"       iconColor="#84CC16" label="Patient Survey (PSQ)" sub="Patient feedback evidence" onPress={() => {}} />
        <PortfolioRow icon="person-outline"      iconColor="#0EA5E9" label="Supervisor Reports" sub="CSR (each post) & ESR (annual)" onPress={() => {}} />
        <PortfolioRow icon="clipboard-outline"   iconColor="#06B6D4" label="Curriculum Mapping" sub="Link evidence to IMT/HST CiPs & procedures" onPress={() => {}} />
        <PortfolioRow icon="calendar-outline"    iconColor="#6B7280" label="PDP & ARCP Admin" sub="PDP updates, Form R / revalidation docs" onPress={() => {}} />

        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 0, backgroundColor: 'transparent' },
  section: { marginTop: 18, marginBottom: 8, fontSize: 14, fontWeight: '800', color: PALETTE.text, opacity: 0.9 },
});
