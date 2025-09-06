import { View, Text, ScrollView, Image } from "react-native";
import React, { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const ONBOARDING_DONE = "onboarding_done";

const Home = () => {
  const router = useRouter();
  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const done = await AsyncStorage.getItem(ONBOARDING_DONE);
        if (done === "true") {
          router.replace("/");
        } else {
          router.replace("/(onboarding)/onboarding");
        }
      } catch (error) {
        console.log("Error reading onboarding status:", error);
        router.replace("/(onboarding)/onboarding");
      }
    };

    setTimeout(checkOnboarding, 300);
  }, [router]);
  return (
    <SafeAreaView className="py-8">
      <ScrollView className="px-3">
        <View className="flex flex-row items-center">
          <View className="flex-1 flex-row items-center gap-2">
            <Image
              source={require("../../assets/images/avatar.png")}
              className="w-10 h-10 rounded-full"
            />
            <Text className="text-2xl font-bold">Hello, GPower</Text>
          </View>
          <Ionicons name="notifications-outline" size={24} color="#0D141C" />
        </View>
        <View className="flex-1 mt-12">
          <Text className="font-bold text-lg ">Dashboard</Text>
          <View className="flex-row h-full gap-2 mt-8">
            <View className="flex-1 bg-[#F0E7FA] w-64 h-28 rounded-xl py-3 px-6">
              <Text className="font-medium">Active Ads</Text>
              <Text className="text-2xl font-bold">0</Text>
            </View>
            <View className="flex-1 bg-[#DAEDFF] w-64 h-28 rounded-xl py-3 px-6">
              <Text className="font-medium">Orders Today</Text>
              <Text className="text-2xl font-bold">0</Text>
            </View>
          </View>
        </View>
        <View className="bg-[#C7E8D6] w-full h-36 rounded-xl py-3 px-6 mt-3">
          <Text className="font-medium">Revenue</Text>
          <Text className="text-2xl font-bold">$0.00</Text>
          <Text className="text-[#088738]">0%</Text>
        </View>
        <View>
          <Text className="font-bold text-lg mt-10">Recent Activity</Text>
          <View className="mt-8">
            <Text className="text-body/50 text-center font-bold">
              No Activity Yet
            </Text>
            <Text className="text-body/50 text-center mt-2">
              You don’t have any activities yet. Your recent activities will
              appear here
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
