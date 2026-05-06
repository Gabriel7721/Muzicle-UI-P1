import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import api from "../src/api/axios";
import { getToken, removeToken } from "../src/utils/auth";

export default function Index() {
  const [loading, setLoading] = useState(true);
  const [redirectTo, setRedirectTo] = useState<"/home" | "/login">("/login");

  useEffect(() => {
    let isMounted = true;

    const bootstrapAuth = async () => {
      try {
        const token = await getToken();

        if (!token) {
          if (isMounted) setRedirectTo("/login");
          return;
        }

        await api.get("/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          timeout: 5000,
        });

        if (isMounted) setRedirectTo("/home");
      } catch (error) {
        await removeToken();
        if (isMounted) setRedirectTo("/login");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    bootstrapAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Redirect href={redirectTo} />;
}
