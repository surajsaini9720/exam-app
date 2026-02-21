import { StyleSheet } from "react-native";

export const dashboardStyles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: "#0B0F1A",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingBottom: 100,
    marginTop:20,
  },

  // Header Section
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 14,
    color: "#999",
  },

  // Card Base
  card: {
    backgroundColor: "#1A1F2E",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },

  // Dashboard Section
  dashSection: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 12,
  },

  // Month/Class Info Card
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  infoItem: {
    flex: 1,
    marginRight: 8,
  },
  infoLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },

  // Subject/Time Grid
  gridContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  gridItem: {
    flex: 1,
    backgroundColor: "#252D3F",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  gridLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 6,
  },
  gridValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },

  // Assignment Box
  assignmentBox: {
    backgroundColor: "#252D3F",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  checkboxContainer: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#4EAFFF",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#4EAFFF",
  },
  checkmark: {
    color: "#0B0F1A",
    fontSize: 14,
    fontWeight: "bold",
  },
  assignmentText: {
    flex: 1,
    fontSize: 14,
    color: "#fff",
  },
  assignmentStatus: {
    fontSize: 12,
    color: "#4EAFFF",
    fontWeight: "600",
  },

  // Exam Row
  examRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#252D3F",
  },
  examInfo: {
    flex: 1,
  },
  examName: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
    marginBottom: 4,
  },
  examDate: {
    fontSize: 12,
    color: "#999",
  },
  examScore: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: "#4EAFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  scoreText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4EAFFF",
  },

  // Student Profile
  profileCard: {
    backgroundColor: "#252D3F",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#4EAFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  profileInitials: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 12,
    color: "#999",
    marginBottom: 4,
  },

  // Stat Row
  statRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 12,
  },
  statItem: {
    flex: 1,
    backgroundColor: "#252D3F",
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 4,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4EAFFF",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#999",
  },

  // Subject List
  subjectItem: {
    backgroundColor: "#252D3F",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  subjectName: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
  subjectTeacher: {
    fontSize: 11,
    color: "#999",
  },
  subjectStatus: {
    fontSize: 12,
    color: "#4EAFFF",
    fontWeight: "600",
  },

  // Empty State
  emptyText: {
    textAlign: "center",
    color: "#666",
    fontSize: 14,
    marginTop: 20,
  },
});
