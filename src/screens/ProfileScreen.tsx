import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme/colors';
import { uz } from '../locales/uz';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useProgressStore } from '../store/progressStore';
import { allLessons } from '../data/lessons';
import { speakArabic } from '../utils/speech';

export function ProfileScreen() {
  const stats = useProgressStore((s) => s.stats);
  const lessons = useProgressStore((s) => s.lessons);
  const settings = useProgressStore((s) => s.settings);
  const updateSettings = useProgressStore((s) => s.updateSettings);
  const reset = useProgressStore((s) => s.resetProgress);

  const completed = Object.values(lessons).filter((l) => l.completed).length;
  const totalWords = allLessons.reduce((s, l) => s + l.vocabulary.length, 0);
  const learnedWords = Object.values(lessons).reduce((s, l) => s + l.vocabularyLearned.length, 0);
  const accuracy = stats.totalAttempts > 0 ? Math.round((stats.totalCorrect / stats.totalAttempts) * 100) : 0;

  const askReset = () => {
    Alert.alert(
      uz.profile.resetProgress,
      uz.profile.confirmReset,
      [
        { text: uz.profile.cancel, style: 'cancel' },
        { text: uz.profile.confirm, style: 'destructive', onPress: () => reset() },
      ]
    );
  };

  const speedOptions: Array<{ label: string; value: number }> = [
    { label: uz.profile.slow, value: 0.5 },
    { label: uz.profile.normal, value: 0.7 },
    { label: uz.profile.fast, value: 1.0 },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{uz.profile.title}</Text>

        {/* Statistics */}
        <Text style={styles.sectionTitle}>{uz.profile.statistics}</Text>
        <Card style={styles.statsCard}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>{uz.home.completedLessons}</Text>
            <Text style={styles.statValue}>{completed} / {allLessons.length}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>{uz.home.learnedWords}</Text>
            <Text style={styles.statValue}>{learnedWords} / {totalWords}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>{uz.profile.correctAnswers}</Text>
            <Text style={styles.statValue}>{stats.totalCorrect} / {stats.totalAttempts}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>{uz.profile.accuracy}</Text>
            <Text style={[styles.statValue, { color: accuracy >= 70 ? colors.success : colors.warning }]}>{accuracy}%</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>{uz.home.streak}</Text>
            <Text style={styles.statValue}>🔥 {stats.streak} {uz.home.days}</Text>
          </View>
        </Card>

        {/* Settings */}
        <Text style={styles.sectionTitle}>{uz.profile.settings}</Text>
        <Card>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>🔊 {settings.soundEnabled ? uz.profile.soundOn : uz.profile.soundOff}</Text>
            <Switch
              value={settings.soundEnabled}
              onValueChange={(v) => updateSettings({ soundEnabled: v })}
              trackColor={{ true: colors.primary, false: colors.border }}
            />
          </View>

          <View style={[styles.settingRow, { flexDirection: 'column', alignItems: 'flex-start' }]}>
            <Text style={[styles.settingLabel, { marginBottom: spacing.sm }]}>{uz.profile.speechRate}</Text>
            <View style={styles.speedRow}>
              {speedOptions.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  style={[styles.speedBtn, settings.speechRate === opt.value && styles.speedBtnActive]}
                  onPress={() => {
                    updateSettings({ speechRate: opt.value });
                    setTimeout(() => speakArabic('بِسْمِ اللهِ'), 100);
                  }}
                >
                  <Text style={[styles.speedText, settings.speechRate === opt.value && styles.speedTextActive]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Card>

        {/* About */}
        <Text style={styles.sectionTitle}>{uz.profile.about}</Text>
        <Card>
          <Text style={styles.aboutText}>📖 Mabdaul Qiroat — 1-qism</Text>
          <Text style={styles.aboutSub}>Asl muallif: San\'atulloh Bekpo\'lat</Text>
          <Text style={styles.aboutSub}>Nashrga tayyorlovchi: Anvar Ahmad</Text>
          <Text style={styles.aboutSub}>{uz.profile.version}: 1.0.0</Text>
        </Card>

        <Button title={uz.profile.resetProgress} variant="danger" onPress={askReset} style={{ marginTop: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontSize: 26, fontWeight: '700', color: colors.text, marginBottom: spacing.lg },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.lg, marginBottom: spacing.md },
  statsCard: { gap: 0 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  statLabel: { fontSize: 14, color: colors.textSecondary },
  statValue: { fontSize: 14, fontWeight: '700', color: colors.text },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm },
  settingLabel: { fontSize: 14, color: colors.text },
  speedRow: { flexDirection: 'row', gap: spacing.sm, alignSelf: 'stretch' },
  speedBtn: { flex: 1, padding: spacing.sm, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  speedBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  speedText: { color: colors.text, fontSize: 13, fontWeight: '600' },
  speedTextActive: { color: '#fff' },
  aboutText: { fontSize: 16, fontWeight: '700', color: colors.text },
  aboutSub: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
});
