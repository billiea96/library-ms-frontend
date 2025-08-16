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
import { Label } from "@/components/ui/label";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function CharacterMatchPage() {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [appearChars, setAppearChars] = useState<string[]>([]);
  const [matchCount, setMatchCount] = useState(0);

  const reset = () => {
    setResult(null);
    setAppearChars([]);
    setMatchCount(0);
  };

  const calculateMatch = () => {
    if (!input1 || !input2) {
      reset();
      return;
    }

    const chars1 = input1.toUpperCase();
    const chars2 = input2.toUpperCase();

    let matchCount = 0;
    const _appearChars = [];
    for (const char of chars1) {
      if (chars2.includes(char)) {
        _appearChars.push(char);
        matchCount++;
      }
    }

    const percentage = (matchCount / chars1.length) * 100;
    setResult(parseFloat(percentage.toFixed(2)));
    setAppearChars(_appearChars);
    setMatchCount(matchCount);
  };

  return (
    <ProtectedRoute>
      <div className="space-y-6 flex justify-center items-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Character Match Calculator</CardTitle>
            <CardDescription>
              Calculate the percentage of characters from the first input that
              appear in the second input
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="input1">First Input</Label>
              <Input
                id="input1"
                value={input1}
                onChange={(e) => {
                  setInput1(e.target.value);
                  reset();
                }}
                placeholder="Enter first string (e.g., ABBCD)"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="input2">Second Input</Label>
              <Input
                id="input2"
                value={input2}
                onChange={(e) => {
                  setInput2(e.target.value);
                  reset();
                }}
                placeholder="Enter second string (e.g., Gallant Duck)"
              />
            </div>
            <Button onClick={calculateMatch} className="w-full">
              Calculate Match
            </Button>
            {result !== null && (
              <div className="mt-4 p-4 bg-blue-50 rounded-md">
                <p className="text-lg font-semibold">Result: {result}%</p>
                <p className="text-sm text-gray-600 mt-1">
                  {result}% of characters from the first input appear in the
                  second input.
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {matchCount} charaters that appear in{" "}
                  <span className="font-bold">{input2}</span>:{" "}
                  {appearChars.join()}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Total charaters in {input1} : {input1.length}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  So, {matchCount} / {input1.length} = {result}%
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
