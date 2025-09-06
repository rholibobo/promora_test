// screens/OnboardingScreen.tsx
import { onboardingData } from "@/constants/onBoarding";
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import PagerView from "react-native-pager-view";
import { useRouter } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

const ONBOARDING_DONE = "onboarding_done";

const { width } = Dimensions.get("window");

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const pagerRef = useRef<PagerView>(null);
  const router = useRouter();

  // Handle page change
  const handlePageSelected = (e: any) => {
    setCurrentIndex(e.nativeEvent.position);
  };

  // Navigate to next screen or finish
  const handleNext = async () => {
    if (currentIndex === onboardingData.length - 1) {
      await AsyncStorage.setItem("onboarding_done", "true");
      router.replace("/"); // Or wherever you want to go
    } else {
      pagerRef.current?.setPage(currentIndex + 1);
    }
  };

  return (
    <View className="px-3 flex-1 py-8 bg-white">
      {/* Pager View for Swiping */}
      <PagerView
        style={styles.pager}
        initialPage={0}
        onPageSelected={handlePageSelected}
        ref={pagerRef}
      >
        {onboardingData.map((item) => (
          <View
            key={item.id}
            className="w-full justify-center items-center"
            collapsable={false}
          >
            <Image
              source={item.image}
              className="w-96 h-80 bg-transparent bg-contain"
            />
            <Text className="mt-3 text-3xl font-bold text-center text-text">
              {item.title}
            </Text>
            <Text className="mt-2 text-center text-base text-body">
              {item.description}
            </Text>
          </View>
        ))}
      </PagerView>

      {/* Dot Indicator */}
      <View style={styles.indicatorContainer}>
        {onboardingData.map((_, i) => (
          <View
            key={i}
            // style={[
            //   styles.dot,
            //   i === currentIndex ? styles.activeDot : styles.inactiveDot,
            // ]}
            className={`w-2.5 h-2.5 rounded-full ${
              i === currentIndex ? "bg-primary" : "bg-light-100"
            }`}
          />
        ))}
      </View>

      {/* Buttons */}
      <View className="w-full">
        <>
          {/* <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.skipButton}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity> */}
          <TouchableOpacity
            className="bg-primary py-5 px-3 rounded-full"
            onPress={handleNext}
          >
            <Text className="text-white text-center">Get Started</Text>
          </TouchableOpacity>
        </>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  pager: {
    flex: 1,
  },
  page: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  image: {
    width: width * 0.8,
    height: width * 0.8 * 0.8,
    resizeMode: "contain",
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0c347d",
    textAlign: "center",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    lineHeight: 24,
  },
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 20,
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  activeDot: {
    backgroundColor: "#0c347d",
    width: 12,
    height: 12,
  },
  inactiveDot: {
    backgroundColor: "#ccc",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 30,
    marginBottom: 40,
  },
  skipButton: {
    fontSize: 16,
    color: "#888",
  },
  nextButton: {
    backgroundColor: "#0c347d",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  nextButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  finalButton: {
    backgroundColor: "#0c347d",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
    alignSelf: "center",
  },
  finalButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
