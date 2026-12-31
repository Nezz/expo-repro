import { fetch } from "expo/fetch";
import { File, Paths } from "expo-file-system";
import { useState } from "react";
import { Button, Platform, ScrollView, Text } from "react-native";

const SERVER = Platform.OS === "android" ? "http://10.0.2.2:3055" : "http://localhost:3055";

export default function App() {
	const [lines, setLines] = useState<string[]>([]);
	const log = (line: string) => {
		console.log(line);
		setLines((shown) => [...shown, line]);
	};

	const run = async (name: string, signal?: AbortSignal) => {
		const start = Date.now();
		const seconds = () => ((Date.now() - start) / 1000).toFixed(1);
		const download = File.downloadFileAsync(`${SERVER}/slow`, new File(Paths.cache, "slow.bin"), {
			idempotent: true,
			signal,
		}).then(() => log(`${name}: download done after ${seconds()} s`));
		await new Promise((resolve) => setTimeout(resolve, 3000));
		const sentAt = Date.now();
		await (await fetch(`${SERVER}/ping`)).text();
		log(`${name}: fetch sent during the download took ${((Date.now() - sentAt) / 1000).toFixed(1)} s`);
		await download;
	};

	return (
		<ScrollView contentContainerStyle={{ paddingTop: 80, padding: 20, gap: 20 }}>
			<Button title="Download without a signal" onPress={() => run("without signal")} />
			<Button title="Download with a signal" onPress={() => run("with signal", new AbortController().signal)} />
			{lines.map((line, index) => (
				<Text key={index}>{line}</Text>
			))}
		</ScrollView>
	);
}
