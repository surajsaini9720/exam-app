import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { examStyles as styles } from "../styles/examStyles";

const TOTAL_QUESTIONS = 50;

export default function ExamScreen() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | null>("A");
  const [timeLeft, setTimeLeft] = useState(1097); // 18:17 in seconds
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleSelectOption = (option: string) => {
    setSelectedOption(option);
    setAnswers({ ...answers, [currentQuestion]: option });
  };

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] || null);
    }
  };

  const handleNext = () => {
    if (currentQuestion < TOTAL_QUESTIONS) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(answers[currentQuestion + 1] || null);
    }
  };

  const handleClear = () => {
    setSelectedOption(null);
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentQuestion];
      return copy;
    });
  };

  const handleSubmit = () => {
    alert(
      `Exam submitted! You answered ${Object.keys(answers).length}/${TOTAL_QUESTIONS} questions.`,
    );
    router.back();
  };

  const questionNumbers = Array.from(
    { length: TOTAL_QUESTIONS },
    (_, i) => i + 1,
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Exam</Text>
            <Text style={styles.headerSubtitle}>
              Question {currentQuestion}/{TOTAL_QUESTIONS}
            </Text>
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{ fontSize: 20, color: "#999" }}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Timer */}
        <View style={styles.timerContainer}>
          <View style={styles.timerCircle}>
            <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
          </View>
          {timeLeft < 300 && (
            <Text style={styles.timeWarning}>⚠ Hurry up!</Text>
          )}
        </View>

        {/* Question Selector */}
        <View style={styles.questionSelectorContainer}>
          <Text style={styles.selectorTitle}>Select Question</Text>
          <ScrollView
            style={styles.questionSelectorBox}
            contentContainerStyle={styles.questionGrid}
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={false}
          >
            {questionNumbers.map((num) => {
              const isAnswered =
                answers[num] !== undefined && answers[num] !== null;
              return (
                <TouchableOpacity
                  key={num}
                  style={[
                    styles.questionButton,
                    isAnswered && styles.questionButtonAnswered,
                    currentQuestion === num && styles.questionButtonActive,
                  ]}
                  onPress={() => {
                    setSelectedOption(answers[num] || null);
                    setCurrentQuestion(num);
                  }}
                >
                  <Text
                    style={[
                      styles.questionNumber,
                      isAnswered && styles.questionNumberAnswered,
                      currentQuestion === num && styles.questionNumberActive,
                    ]}
                  >
                    {num}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Question Card */}
        <View style={styles.questionCard}>
          <Text style={styles.questionText}>
            Q{currentQuestion}. Sample Question {currentQuestion}?
          </Text>

          {/* Options */}
          {["A", "B", "C", "D"].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionButton,
                selectedOption === option && styles.optionButtonSelected,
              ]}
              onPress={() => handleSelectOption(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedOption === option && styles.optionTextSelected,
                ]}
              >
                {option}. Option {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Navigation Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.navButton, styles.previousButton]}
            onPress={handlePrevious}
            disabled={currentQuestion === 1}
          >
            <Text style={styles.buttonText}>Previous</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.navButton, styles.nextButton]}
            onPress={handleNext}
            disabled={currentQuestion === TOTAL_QUESTIONS}
          >
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[
              styles.clearButton,
              !answers[currentQuestion] && styles.clearButtonDisabled,
            ]}
            onPress={handleClear}
            disabled={!answers[currentQuestion]}
          >
            <Text style={styles.buttonText}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
