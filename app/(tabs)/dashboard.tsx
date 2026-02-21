import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useAuth } from "../../context/AuthContext";
import { dashboardStyles as styles } from "../../styles/dashboardStyles";

export default function Dashboard() {
  const router = useRouter();
  const { logout } = useAuth();
  const [assignments, setAssignments] = useState([
    { id: 1, text: "Physics homework", status: "pending", checked: false },
    { id: 2, text: "Math worksheet", status: "pending", checked: true },
  ]);

  const toggleAssignment = (id: number) => {
    setAssignments(
      assignments.map((a) => (a.id === id ? { ...a, checked: !a.checked } : a)),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Dashboard</Text>
          <Text style={styles.subGreeting}>Your Academic Overview</Text>
        </View>

        {/* Student Profile Section */}
        <View style={styles.dashSection}>
          <View style={styles.profileCard}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileInitials}>SN</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Student Name</Text>
             
            </View>
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>95%</Text>
            <Text style={styles.statLabel}>Attendance</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Rank</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8.5</Text>
            <Text style={styles.statLabel}>GPA</Text>
          </View>
        </View>

        {/* Today Class Section */}
        <View style={styles.dashSection}>
          <Text style={styles.sectionTitle}>Today Class - LIKE</Text>
          <View style={styles.card}>
            <View style={styles.gridContainer}>
              <View style={styles.gridItem}>
                <Text style={styles.gridLabel}>Math</Text>
                <Text style={styles.gridValue}>English</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.gridLabel}>Time</Text>
                <Text style={styles.gridValue}>-</Text>
              </View>
            </View>
            <View style={[styles.gridContainer, { marginTop: 12 }]}>
              <View style={styles.gridItem}>
                <Text style={styles.gridLabel}>Science</Text>
                <Text style={styles.gridValue}>Upcoming</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.gridLabel}>Time</Text>
                <Text style={styles.gridValue}>-</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Assignments Section */}
        <View style={styles.dashSection}>
          <Text style={styles.sectionTitle}>Assignments</Text>
          <View style={styles.card}>
            {assignments.map((assignment) => (
              <TouchableOpacity
                key={assignment.id}
                style={styles.assignmentBox}
                onPress={() => toggleAssignment(assignment.id)}
              >
                <View
                  style={[
                    styles.checkboxContainer,
                    assignment.checked && styles.checkboxChecked,
                  ]}
                >
                  {assignment.checked && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>
                <Text style={styles.assignmentText}>{assignment.text}</Text>
                <Text style={styles.assignmentStatus}>{assignment.status}</Text>
              </TouchableOpacity>
            ))}
            
          </View>
        </View>

        {/* Upcoming Exams Section */}
        <View style={styles.dashSection}>
          <Text style={styles.sectionTitle}>Upcoming Exams</Text>
          <View style={styles.card}>
            <View style={styles.examRow}>
              <View style={styles.examInfo}>
                <Text style={styles.examName}>Math End-Test</Text>
                <Text style={styles.examDate}>Science Quiz</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.gridLabel}>Time</Text>
                <Text style={styles.gridValue}>-</Text>
              </View>
            </View>

            <View style={styles.examRow}>
              <View style={styles.examInfo}>
                <Text style={styles.examName}>Friday 14 JAN</Text>
                <Text style={styles.examDate}>Monday 13 4H</Text>
              </View>
               <View style={styles.gridItem}>
                <Text style={styles.gridLabel}>Time</Text>
                <Text style={styles.gridValue}>-</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Results Section */}
        <View style={styles.dashSection}>
          <Text style={styles.sectionTitle}>Results</Text>
          <View style={styles.card}>
            <View style={styles.examRow}>
              <View style={styles.examInfo}>
                <Text style={styles.examName}>authored</Text>
                <Text style={styles.examDate}>Test</Text>
              </View>
              <Text style={styles.examScore}>82%</Text>
            </View>
            <View style={styles.examRow}>
              <View style={styles.examInfo}>
                <Text style={styles.examName}>Scale</Text>
                <Text style={styles.examDate}>-</Text>
              </View>
              <Text style={styles.examScore}>50/2</Text>
            </View>
          </View>
        </View>

        {/* Subjects Section */}
        <View style={styles.dashSection}>
          <Text style={styles.sectionTitle}>Enrolled Subjects</Text>
          <View style={styles.card}>
            <View style={styles.subjectItem}>
              <View>
                <Text style={styles.subjectName}>Mathematics</Text>
                <Text style={styles.subjectTeacher}>Mrs. Sharma</Text>
              </View>
              <Text style={styles.subjectStatus}>Active</Text>
            </View>
            <View style={styles.subjectItem}>
              <View>
                <Text style={styles.subjectName}>Science</Text>
                <Text style={styles.subjectTeacher}>Mr. Verma</Text>
              </View>
              <Text style={styles.subjectStatus}>Active</Text>
            </View>
            <View style={styles.subjectItem}>
              <View>
                <Text style={styles.subjectName}>English</Text>
                <Text style={styles.subjectTeacher}>Ms. Singh</Text>
              </View>
              <Text style={styles.subjectStatus}>Active</Text>
            </View>
            <View style={styles.subjectItem}>
              <View>
                <Text style={styles.subjectName}>History</Text>
                <Text style={styles.subjectTeacher}>Dr. Patel</Text>
              </View>
              <Text style={styles.subjectStatus}>Active</Text>
            </View>
          </View>
        </View>

        {/* Class Details Section */}
        <View style={styles.dashSection}>
          <Text style={styles.sectionTitle}>Class Details</Text>
          <View style={styles.card}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Class</Text>
                <Text style={styles.infoValue}>10-A</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Section</Text>
                <Text style={styles.infoValue}>A</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Class Teacher</Text>
                <Text style={styles.infoValue}>Mrs. Gupta</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Room No</Text>
                <Text style={styles.infoValue}>12-B</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Enter Exam Button */}
        <TouchableOpacity
          onPress={() => router.push("/exam" as any)}
          style={[
            styles.card,
            { backgroundColor: "#a1c5e2", marginTop: 20, padding: 16 },
          ]}
        >
          <Text
            style={{
              color: "#000",
              textAlign: "center",
              fontWeight: "700",
              fontSize: 16,
            }}
          >
            📝 Enter Exam
          </Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity
          onPress={logout}
          style={[
            styles.card,
            { backgroundColor: "#FF6B6B", marginTop: 20, padding: 12 },
          ]}
        >
          <Text
            style={{
              color: "#fff",
              textAlign: "center",
              fontWeight: "600",
              fontSize: 16,
            }}
          >
            Logout
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
