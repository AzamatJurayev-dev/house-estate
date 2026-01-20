"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import AppSelect from "@/components/AppSelect";

/* ================= PAGE ================= */

export default function SettingsPage() {
    const [orgName, setOrgName] = useState("My LMS Academy");
    const [timezone, setTimezone] = useState("Asia/Tashkent");
    const [language, setLanguage] = useState("uz");
    const [darkMode, setDarkMode] = useState(false);

    const saveSettings = () => {
        alert("Settings saved (mock)");
    };

    return (
        <div className="space-y-6 max-w-3xl">
            {/* HEADER */}
            <h1 className="text-2xl font-semibold">Settings</h1>

            {/* ORGANIZATION */}
            <Card className="rounded-2xl">
                <CardHeader>
                    <CardTitle>Organization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label>Organization name</Label>
                        <Input
                            value={orgName}
                            onChange={(e) => setOrgName(e.target.value)}
                        />
                    </div>

                    <div>
                        <Label>Timezone</Label>
                       <AppSelect/>
                    </div>
                </CardContent>
            </Card>

            {/* PREFERENCES */}
            <Card className="rounded-2xl">
                <CardHeader>
                    <CardTitle>Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label>Language</Label>
                        <AppSelect/>
                    </div>

                    <div className="flex items-center justify-between">
                        <Label>Dark mode</Label>
                        <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                    </div>
                </CardContent>
            </Card>

            {/* SAVE */}
            <div className="flex justify-end">
                <Button onClick={saveSettings}>Save settings</Button>
            </div>
        </div>
    );
}
