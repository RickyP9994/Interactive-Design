import React, { useEffect, useMemo, useState } from "react";
import {
  Alert, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView,
  StatusBar, StyleSheet, Text, TextInput, View
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const C = {
  bg: "#111111", panel: "#202020", panel2: "#292929", red: "#BF2F2F",
  redBright: "#E33434", white: "#F0EEEA", muted: "#A6A39D",
  olive: "#686A52", beige: "#BA9760", line: "#393939", black: "#080808"
};

type Tab = "home" | "activity" | "assistant" | "profile";
const NAV: { key: Tab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: "home", label: "Home", icon: "home" },
  { key: "activity", label: "Activity", icon: "stats-chart" },
  { key: "assistant", label: "AI Search", icon: "search" },
  { key: "profile", label: "Profile", icon: "person-circle" }
];

function Card({ children, style }: any) {
  return <View style={[styles.card, style]}>{children}</View>;
}
function Heading({ title, sub }: { title: string; sub?: string }) {
  return <View style={{ marginBottom: 17 }}>
    <Text style={styles.pageTitle}>{title}</Text>
    {!!sub && <Text style={styles.sub}>{sub}</Text>}
  </View>;
}
function Progress({ value, color = C.red }: { value: number; color?: string }) {
  return <View style={styles.track}><View style={[styles.fill, { width: `${Math.max(0, Math.min(value, 100))}%`, backgroundColor: color }]} /></View>;
}
function ActionButton({ title, onPress, secondary = false }: any) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.action, secondary && styles.actionSecondary, pressed && { opacity: .75 }]}>
    <Text style={[styles.actionText, secondary && { color: C.white }]}>{title}</Text>
  </Pressable>;
}
function Stat({ value, label }: { value: string; label: string }) {
  return <View style={{ flex: 1 }}>
    <Text style={styles.statValue}>{value}</Text><Text style={styles.statLabel}>{label}</Text>
  </View>;
}

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [training, setTraining] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [name, setName] = useState("Athlete");
  const [trainingSince, setTrainingSince] = useState("2026");
  const [primary, setPrimary] = useState("Build strength");
  const [secondary, setSecondary] = useState("Improve endurance");
  const [profilePhoto, setProfilePhoto] = useState("AE");
  const [goal, setGoal] = useState(75);

  useEffect(() => {
    if (!training) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [training]);

  const time = useMemo(() => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  }, [seconds]);

  const askAssistant = () => {
    const q = prompt.trim().toLowerCase();
    if (!q) { Alert.alert("Enter a prompt", "Type a fitness question to get a response."); return; }
    let result = "Start with a manageable plan, focus on consistent training, and track your sessions in Athlete's Edge. This demo assistant uses sample guidance and is not connected to a live AI service.";
    if (q.includes("beginner") || q.includes("start")) result = "A simple starting point is to plan a few balanced training sessions each week, learn each movement with controlled technique, and increase difficulty gradually. Use the Goals and Schedule sections to keep your plan organized.";
    else if (q.includes("strength") || q.includes("muscle")) result = "For a strength-focused goal, record your exercises, sets, repetitions and weights. Review your weekly progress and aim for gradual, consistent improvements while allowing time for recovery.";
    else if (q.includes("endurance") || q.includes("cardio")) result = "For endurance, schedule repeatable cardio sessions and track duration over time. Increase duration or intensity gradually, and use your weekly progress view to monitor consistency.";
    else if (q.includes("schedule") || q.includes("plan")) result = "Choose training days that fit your routine, add them to your schedule, and leave recovery time between demanding sessions. Your schedule in this demo is a sample you can use as a starting point.";
    setAnswer(result);
  };

  const renderHome = () => <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.brandRow}>
      <View><Text style={styles.eyebrow}>WELCOME BACK</Text><Text style={styles.brand}>ATHLETE'S <Text style={{ color: C.red }}>EDGE</Text></Text></View>
      <View style={styles.avatarSmall}><Text style={styles.avatarText}>{profilePhoto}</Text></View>
    </View>
    <Heading title="Your training hub" sub="Stay focused. Track progress. Keep moving." />
    <Card style={styles.hero}>
      <Text style={styles.eyebrow}>TODAY'S FOCUS</Text>
      <Text style={styles.heroTitle}>Every session moves you forward.</Text>
      <Text style={styles.mutedText}>Your goals are built one workout at a time.</Text>
      <View style={styles.heroBottom}>
        <View><Text style={styles.heroMetric}>{goal}%</Text><Text style={styles.statLabel}>Goal progress</Text></View>
        <View style={{ flex: 1, marginLeft: 18 }}><Progress value={goal}/><Text style={styles.tiny}>Weekly goal completion</Text></View>
      </View>
    </Card>
    <Text style={styles.sectionTitle}>TRAINING TRACKER</Text>
    <Card>
      <View style={styles.timerRow}>
        <View><Text style={styles.cardTitle}>{training ? "SESSION IN PROGRESS" : "READY TO TRAIN?"}</Text><Text style={styles.timer}>{time}</Text><Text style={styles.tiny}>Training time</Text></View>
        <View style={[styles.liveDot, { backgroundColor: training ? "#65A36B" : C.muted }]} />
      </View>
      <ActionButton title={training ? "STOP TRAINING" : "START TRAINING"} onPress={() => setTraining(v => !v)}/>
      <Text style={styles.tiny}>Timer runs while this app is open. Session data is a local demonstration.</Text>
    </Card>
    <Text style={styles.sectionTitle}>GOALS</Text>
    <Card>
      <View style={styles.rowBetween}><Text style={styles.cardTitle}>Weekly activity goal</Text><Text style={styles.redText}>{goal}%</Text></View>
      <Progress value={goal}/>
      <View style={styles.rowBetween}><Text style={styles.tiny}>Progress toward your target</Text><Text style={styles.tiny}>Adjust goal</Text></View>
      <View style={styles.goalButtons}>
        {[50, 75, 100].map(v => <Pressable key={v} onPress={() => setGoal(v)} style={[styles.goalChip, goal === v && styles.goalChipActive]}><Text style={styles.goalChipText}>{v}%</Text></Pressable>)}
      </View>
    </Card>
    <Text style={styles.sectionTitle}>SCHEDULE</Text>
    <Card>
      {[["MON","Strength training","09:00 AM"],["WED","Cardio session","06:00 PM"],["FRI","Full-body training","05:30 PM"]].map((x, i) =>
        <View key={x[0]} style={[styles.scheduleRow, i > 0 && { borderTopWidth: 1, borderTopColor: C.line }]}>
          <View style={styles.dayBox}><Text style={styles.dayText}>{x[0]}</Text></View>
          <View style={{ flex: 1 }}><Text style={styles.cardTitle}>{x[1]}</Text><Text style={styles.tiny}>{x[2]}</Text></View>
          <Ionicons name="chevron-forward" size={18} color={C.muted}/>
        </View>)}
      <Text style={styles.tiny}>Example schedule from the project wireframe.</Text>
    </Card>
  </ScrollView>;

  const renderActivity = () => <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <Heading title="Activity tracker" sub="Your progress, at a glance."/>
    <Card style={styles.activityHero}>
      <Text style={styles.eyebrow}>DAILY PROGRESS</Text><Text style={styles.bigPercent}>68<Text style={styles.percentSign}>%</Text></Text>
      <Progress value={68}/><Text style={styles.mutedText}>Daily activity target</Text>
    </Card>
    <Text style={styles.sectionTitle}>PROGRESS OVERVIEW</Text>
    <Card>
      <View style={styles.rowBetween}><Text style={styles.cardTitle}>Weekly progress</Text><Text style={styles.redText}>72%</Text></View>
      <Progress value={72}/>
      <View style={styles.chartRow}>
        {[42, 68, 54, 82, 62, 92, 72].map((v, i) => <View key={i} style={styles.barColumn}>
          <View style={styles.barTrack}><View style={[styles.bar, { height: `${v}%`, backgroundColor: i === 5 ? C.redBright : C.olive }]} /></View>
          <Text style={styles.barLabel}>{["M","T","W","T","F","S","S"][i]}</Text>
        </View>)}
      </View>
      <Text style={styles.tiny}>Illustrative weekly activity values</Text>
    </Card>
    <Card>
      <View style={styles.rowBetween}><Text style={styles.cardTitle}>Goal progress</Text><Text style={styles.redText}>{goal}%</Text></View>
      <Progress value={goal} color={C.beige}/>
      <Text style={styles.mutedText}>Your selected goal completion</Text>
    </Card>
    <Text style={styles.sectionTitle}>TRAINING SUMMARY</Text>
    <Card style={styles.statsCard}>
      <Stat value="04" label="Sessions this week"/><View style={styles.statDivider}/><Stat value="3.5h" label="Time trained"/><View style={styles.statDivider}/><Stat value="72%" label="Weekly progress"/>
    </Card>
    <Text style={styles.tiny}>Sample values for the school-project prototype.</Text>
  </ScrollView>;

  const renderAssistant = () => <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Heading title="AI Assistant" sub="Prompt-based fitness search and responses."/>
      <Card style={styles.assistantIntro}>
        <View style={styles.aiIcon}><Ionicons name="sparkles" color={C.white} size={24}/></View>
        <Text style={styles.cardTitle}>Your training companion</Text>
        <Text style={styles.mutedText}>Ask about strength, endurance, getting started or planning a training schedule.</Text>
      </Card>
      <Text style={styles.sectionTitle}>TRY A PROMPT</Text>
      {["How do I get started as a beginner?","How can I improve strength?","Help me plan an endurance routine."].map(p =>
        <Pressable key={p} onPress={() => setPrompt(p)} style={styles.promptSuggestion}><Text style={styles.promptText}>{p}</Text><Ionicons name="arrow-up" color={C.red} size={18}/></Pressable>)}
      <Text style={styles.sectionTitle}>PROMPT-BASED SEARCH</Text>
      <Card>
        <TextInput value={prompt} onChangeText={setPrompt} placeholder="Ask a fitness question..." placeholderTextColor={C.muted} multiline style={styles.promptInput}/>
        <ActionButton title="GET RESPONSE" onPress={askAssistant}/>
      </Card>
      {!!answer && <><Text style={styles.sectionTitle}>PROMPT RESPONSE</Text><Card style={{ borderLeftWidth: 3, borderLeftColor: C.red }}><Text style={styles.answerText}>{answer}</Text></Card></>}
      <Text style={styles.tiny}>Prototype note: this assistant uses predefined example responses. A live AI connection is not included.</Text>
    </ScrollView>
  </KeyboardAvoidingView>;

  const renderProfile = () => <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <Heading title="Profile" sub="Your training information."/>
    <Card style={{ alignItems: "center", paddingVertical: 25 }}>
      <View style={styles.avatarLarge}><Text style={styles.avatarLargeText}>{profilePhoto}</Text></View>
      <Text style={[styles.cardTitle, { fontSize: 20, marginTop: 12 }]}>{name || "Athlete"}</Text>
      <Text style={styles.tiny}>ATHLETE'S EDGE MEMBER</Text>
      <Pressable onPress={() => Alert.alert("Profile photo", "Photo upload can be connected in a later version. Your initials are shown for this prototype.")}><Text style={styles.redText}>EDIT PROFILE PHOTO</Text></Pressable>
    </Card>
    <Text style={styles.sectionTitle}>PROFILE DETAILS</Text>
    <Card>
      <Text style={styles.fieldLabel}>NAME</Text><TextInput value={name} onChangeText={setName} style={styles.fieldInput} placeholder="Your name" placeholderTextColor={C.muted}/>
      <Text style={styles.fieldLabel}>TRAINING SINCE</Text><TextInput value={trainingSince} onChangeText={setTrainingSince} style={styles.fieldInput} placeholder="e.g. 2022" placeholderTextColor={C.muted}/>
      <Text style={styles.fieldLabel}>PROFILE INITIALS</Text><TextInput value={profilePhoto} onChangeText={setProfilePhoto} maxLength={3} autoCapitalize="characters" style={styles.fieldInput} placeholder="AE" placeholderTextColor={C.muted}/>
    </Card>
    <Text style={styles.sectionTitle}>TRAINING INFORMATION</Text>
    <Card>
      <View style={styles.profileStat}><Text style={styles.fieldLabel}>TOTAL HOURS TRAINED</Text><Text style={styles.profileStatValue}>12.5 hrs</Text></View>
      <Text style={styles.fieldLabel}>PRIMARY PURPOSE OF TRAINING</Text><TextInput value={primary} onChangeText={setPrimary} style={styles.fieldInput}/>
      <Text style={styles.fieldLabel}>SECONDARY PURPOSE OF TRAINING</Text><TextInput value={secondary} onChangeText={setSecondary} style={styles.fieldInput}/>
      <Text style={styles.tiny}>Example profile information based on your wireframe.</Text>
    </Card>
    <ActionButton title="SAVE PROFILE DETAILS" onPress={() => Alert.alert("Profile updated", "Your changes are reflected in this session.")}/>
  </ScrollView>;

  const current = tab === "home" ? renderHome() : tab === "activity" ? renderActivity() : tab === "assistant" ? renderAssistant() : renderProfile();

  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor={C.bg}/>
    <View style={styles.appShell}>
      <View style={styles.topLine}><View style={styles.brandMark}><Text style={styles.brandMarkText}>A</Text></View><Text style={styles.topBrand}>ATHLETE'S <Text style={{ color: C.red }}>EDGE</Text></Text><Pressable onPress={() => setSettingsOpen(v => !v)} style={styles.settingsButton}><Ionicons name="settings-outline" size={21} color={C.white}/></Pressable></View>
      {settingsOpen ? <ScrollView contentContainerStyle={styles.content}>
        <Heading title="Settings" sub="Application preferences."/>
        <Card><Text style={styles.cardTitle}>ATHLETE'S EDGE</Text><Text style={styles.mutedText}>A fitness tracking concept built from your school-project idea map and wireframes.</Text></Card>
        <Card><Text style={styles.cardTitle}>ABOUT THIS PROTOTYPE</Text><Text style={styles.mutedText}>The app uses sample activity values and local session state. It does not currently have accounts, cloud storage, live AI or a connected wearable.</Text></Card>
        <ActionButton title="BACK TO APP" onPress={() => setSettingsOpen(false)}/>
      </ScrollView> : current}
      <View style={styles.bottomNav}>
        {NAV.map(n => <Pressable key={n.key} onPress={() => { setSettingsOpen(false); setTab(n.key); }} style={styles.navItem}>
          <Ionicons name={n.icon} size={21} color={tab === n.key && !settingsOpen ? C.redBright : C.muted}/>
          <Text style={[styles.navLabel, tab === n.key && !settingsOpen && { color: C.white }]}>{n.label}</Text>
          {tab === n.key && !settingsOpen && <View style={styles.navIndicator}/>}
        </Pressable>)}
        <Pressable onPress={() => setSettingsOpen(v => !v)} style={styles.navItem}><Ionicons name="settings-outline" size={21} color={settingsOpen ? C.redBright : C.muted}/><Text style={[styles.navLabel, settingsOpen && { color: C.white }]}>Settings</Text>{settingsOpen && <View style={styles.navIndicator}/>}</Pressable>
      </View>
    </View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg }, appShell: { flex: 1, backgroundColor: C.bg },
  topLine: { height: 58, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: C.line },
  brandMark: { width: 30, height: 30, borderRadius: 9, backgroundColor: C.red, alignItems: "center", justifyContent: "center", marginRight: 9 },
  brandMarkText: { color: C.white, fontWeight: "900", fontSize: 18 }, topBrand: { color: C.white, fontWeight: "900", letterSpacing: 1.5, fontSize: 13, flex: 1 },
  settingsButton: { padding: 8 }, content: { padding: 20, paddingBottom: 30 },
  brandRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 24 },
  eyebrow: { color: C.redBright, fontSize: 10, fontWeight: "800", letterSpacing: 1.8, marginBottom: 6 },
  brand: { color: C.white, fontSize: 21, fontWeight: "900", letterSpacing: 1.2 },
  avatarSmall: { width: 39, height: 39, borderRadius: 20, backgroundColor: C.panel2, borderWidth: 1, borderColor: C.red, alignItems: "center", justifyContent: "center" },
  avatarText: { color: C.white, fontWeight: "800" }, pageTitle: { color: C.white, fontSize: 27, fontWeight: "800", letterSpacing: -.5 },
  sub: { color: C.muted, fontSize: 13, marginTop: 5 }, card: { backgroundColor: C.panel, borderRadius: 15, padding: 17, marginBottom: 14, borderWidth: 1, borderColor: C.line },
  hero: { backgroundColor: "#29201F", borderColor: "#54302D", padding: 20 }, heroTitle: { color: C.white, fontSize: 24, fontWeight: "800", lineHeight: 30, maxWidth: 280 },
  mutedText: { color: C.muted, fontSize: 13, lineHeight: 20, marginTop: 6 }, heroBottom: { flexDirection: "row", alignItems: "center", marginTop: 20 },
  heroMetric: { color: C.white, fontSize: 31, fontWeight: "900" }, statLabel: { color: C.muted, fontSize: 10, marginTop: 3 },
  track: { height: 8, backgroundColor: "#44413D", borderRadius: 9, overflow: "hidden", marginVertical: 10 },
  fill: { height: "100%", borderRadius: 9 }, tiny: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 7 },
  sectionTitle: { color: C.muted, fontSize: 10, letterSpacing: 1.7, fontWeight: "800", marginTop: 10, marginBottom: 10 },
  timerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
  cardTitle: { color: C.white, fontWeight: "700", fontSize: 14 }, timer: { color: C.white, fontSize: 34, fontWeight: "800", letterSpacing: 2, marginTop: 8 },
  liveDot: { width: 11, height: 11, borderRadius: 6 }, action: { backgroundColor: C.red, borderRadius: 10, paddingVertical: 14, alignItems: "center", justifyContent: "center", marginTop: 10 },
  actionSecondary: { backgroundColor: C.panel2, borderWidth: 1, borderColor: C.line }, actionText: { color: C.white, fontWeight: "900", fontSize: 11, letterSpacing: 1.2 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, redText: { color: C.redBright, fontSize: 12, fontWeight: "800", marginTop: 9 },
  goalButtons: { flexDirection: "row", gap: 8, marginTop: 10 }, goalChip: { borderRadius: 20, backgroundColor: C.panel2, paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1, borderColor: C.line },
  goalChipActive: { borderColor: C.red, backgroundColor: "#422321" }, goalChipText: { color: C.white, fontSize: 11, fontWeight: "700" },
  scheduleRow: { flexDirection: "row", alignItems: "center", paddingVertical: 12, gap: 12 }, dayBox: { backgroundColor: "#382321", width: 43, height: 42, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  dayText: { color: C.redBright, fontSize: 11, fontWeight: "900" }, bottomNav: { height: 66, flexDirection: "row", backgroundColor: C.black, borderTopWidth: 1, borderTopColor: C.line, justifyContent: "space-around", alignItems: "center", paddingBottom: Platform.OS === "ios" ? 0 : 3 },
  navItem: { flex: 1, height: "100%", alignItems: "center", justifyContent: "center", gap: 3 }, navLabel: { color: C.muted, fontSize: 9, fontWeight: "600" }, navIndicator: { position: "absolute", top: 0, width: 24, height: 2, backgroundColor: C.red },
  activityHero: { backgroundColor: "#29201F", borderColor: "#54302D" }, bigPercent: { color: C.white, fontSize: 56, fontWeight: "900", marginTop: 8 }, percentSign: { color: C.red, fontSize: 28 },
  chartRow: { flexDirection: "row", height: 130, alignItems: "flex-end", justifyContent: "space-between", marginTop: 20 }, barColumn: { flex: 1, alignItems: "center", height: "100%", justifyContent: "flex-end" },
  barTrack: { height: 105, width: 17, backgroundColor: "#3A3A36", borderRadius: 5, justifyContent: "flex-end", overflow: "hidden" }, bar: { width: "100%", borderRadius: 5 },
  barLabel: { color: C.muted, fontSize: 10, marginTop: 7 }, statsCard: { flexDirection: "row", alignItems: "center" }, statValue: { color: C.white, fontSize: 22, fontWeight: "900" },
  statDivider: { height: 35, width: 1, backgroundColor: C.line, marginHorizontal: 10 }, assistantIntro: { alignItems: "flex-start" }, aiIcon: { width: 43, height: 43, borderRadius: 13, backgroundColor: C.red, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  promptSuggestion: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: C.panel, borderRadius: 10, borderWidth: 1, borderColor: C.line, padding: 14, marginBottom: 8 },
  promptText: { color: C.white, fontSize: 12, flex: 1, marginRight: 10 }, promptInput: { minHeight: 85, color: C.white, textAlignVertical: "top", fontSize: 14, padding: 3 },
  answerText: { color: C.white, fontSize: 14, lineHeight: 23 }, avatarLarge: { width: 78, height: 78, borderRadius: 39, backgroundColor: C.red, alignItems: "center", justifyContent: "center", borderWidth: 4, borderColor: "#66302D" },
  avatarLargeText: { color: C.white, fontSize: 25, fontWeight: "900" }, fieldLabel: { color: C.muted, fontSize: 9, letterSpacing: 1.2, fontWeight: "800", marginTop: 12, marginBottom: 6 },
  fieldInput: { color: C.white, backgroundColor: C.panel2, borderRadius: 8, borderWidth: 1, borderColor: C.line, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, marginBottom: 4 },
  profileStat: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, profileStatValue: { color: C.white, fontSize: 20, fontWeight: "900" }
});
