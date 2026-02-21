import { StyleSheet } from "react-native";

export const examStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0F1A",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingBottom: 100,
    marginTop:30,
  },

  // Header
  header: {
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#999",
  },

  // Timer Section
  timerContainer: {
    alignItems: "center",
    marginBottom: 28,
  },
  timerCircle: {
    width: 180,
    height: 160,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: "#00D9FF",
    alignItems: "center",
    justifyContent: "center",
  },
  timerText: {
    fontSize: 30,
    fontWeight: "700",
    color: "#00D9FF",
  },
  timeWarning: {
    fontSize: 12,
    color: "#FF4444",
    marginTop: 12,
  },

  // Question Selector
  questionSelectorContainer: {
    marginBottom: 24,
  },
  selectorTitle: {
    fontSize: 14,
    color: "#999",
    marginBottom: 12,
  },
  // make selector box scrollable with fixed height
  questionSelectorBox: {
    maxHeight: 150,
    borderRadius: 16,
    paddingHorizontal: 30,
    paddingVertical: 12,
    backgroundColor: "#1A1F2E",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#20252E",
    padding: "auto",
   
  },
  questionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    paddingHorizontal: 4,
  },
  questionButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#252D3F",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#252D3F",
    margin: 6,
  },
  // answered question (filled circle)
  questionButtonAnswered: {
    backgroundColor: "#22C55E",
    borderColor: "#22C55E",
  },
  questionButtonActive: {
    backgroundColor: "#22C55E",
    borderColor: "#22C55E",
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#999",
  },
  questionNumberAnswered: {
    color: "#fff",
  },
  questionNumberActive: {
    color: "#fff",
  },

  // Question Section
  questionCard: {
    backgroundColor: "#1A1F2E",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  questionText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 20,
  },

  // Options
  optionButton: {
    backgroundColor: "#252D3F",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#252D3F",
  },
  optionButtonSelected: {
    backgroundColor: "#22C55E",
    borderColor: "#22C55E",
  },
  optionText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
  },
  optionTextSelected: {
    color: "#fff",
  },

  // Action Buttons
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 20,
  },
  navButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  previousButton: {
    backgroundColor: "#7F00FF",
  },
  nextButton: {
    backgroundColor: "#7F00FF",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 12,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4A4A4A",
  },
  clearButtonDisabled: {
    backgroundColor: "#333",
    opacity: 0.6,
  },
  submitButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF4444",
  },

  // Empty State
  emptyText: {
    textAlign: "center",
    color: "#666",
    fontSize: 14,
    marginTop: 10,
  },
});
