"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Recommendation } from "@/types";
import { getBookRecommendations } from "@/api/books";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function RecommendationsPage() {
  const [preferences, setPreferences] = useState<string[]>([""]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);

  const handlePreferenceChange = (index: number, value: string) => {
    const newPreferences = [...preferences];
    newPreferences[index] = value;
    setPreferences(newPreferences);
  };

  const addPreference = () => {
    setPreferences([...preferences, ""]);
  };

  const removePreference = (index: number) => {
    if (preferences.length === 1) return;
    const newPreferences = [...preferences];
    newPreferences.splice(index, 1);
    setPreferences(newPreferences);
  };

  const getRecommendations = async () => {
    // Filter out empty preferences
    const validPreferences = preferences.filter((pref) => pref.trim() !== "");
    if (validPreferences.length === 0) {
      alert("Please enter at least one preference");
      return;
    }

    setLoading(true);
    try {
      const recommendations = await getBookRecommendations(validPreferences);
      setRecommendations(recommendations.data);
    } catch (error) {
      console.error("Failed to get recommendations:", error);
      alert("Failed to get recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="container flex flex-col items-center justify-center gap-6">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Book Recommendations
            </CardTitle>
            <CardDescription>
              Enter your reading preferences to get personalized book
              recommendations. Enter keywords or genres you&apos;re interested
              in
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {preferences.map((preference, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Input
                  value={preference}
                  onChange={(e) =>
                    handlePreferenceChange(index, e.target.value)
                  }
                  placeholder={`Preference ${index + 1}`}
                  className="flex-1"
                />
                {preferences.length > 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removePreference(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <div className="flex space-x-2">
              <Button variant="outline" onClick={addPreference}>
                Add Preference
              </Button>
              <Button onClick={getRecommendations} disabled={loading}>
                {loading ? "Finding Books..." : "Get Recommendations"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {recommendations.length > 0 && (
          <div className="container space-y-4">
            <h2 className="text-xl font-semibold">Recommended Books</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recommendations.map((rec, index) => (
                <Card
                  key={rec.book.id}
                  className="transition-shadow hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">
                          {rec.book.title}
                        </CardTitle>
                        <CardDescription>by {rec.book.author}</CardDescription>
                      </div>
                      <Badge variant={index === 0 ? "default" : "secondary"}>
                        {rec.matchPercentage}% match
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {rec.matchCount} of{" "}
                        {preferences.filter((p) => p).length} preferences
                        matched
                      </span>
                      <span
                        className={`text-sm ${
                          rec.book.available ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {rec.book.available ? "Available" : "Borrowed"}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {recommendations.length === 0 &&
          !loading &&
          preferences.some((p) => p) && (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-gray-500">
                  No books match your preferences. Try different keywords.
                </p>
              </CardContent>
            </Card>
          )}
      </div>
    </ProtectedRoute>
  );
}
