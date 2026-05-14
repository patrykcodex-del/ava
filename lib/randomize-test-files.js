const UINT32_MAX_PLUS_ONE = 4_294_967_296;

export function createSeed() {
	return Math.floor(Math.random() * UINT32_MAX_PLUS_ONE).toString(36);
}

function hashSeed(seed) {
	let hash = 2_166_136_261;
	for (const character of seed) {
		hash = ((hash * 16_777_619) + character.codePointAt(0)) % UINT32_MAX_PLUS_ONE;
	}

	return hash || 1;
}

function createRandom(seed) {
	let state = hashSeed(seed);

	return () => {
		state = ((state * 1_664_525) + 1_013_904_223) % UINT32_MAX_PLUS_ONE;
		return state / UINT32_MAX_PLUS_ONE;
	};
}

export function randomizeTestFiles(files, seed) {
	const random = createRandom(String(seed));
	const randomized = [...files];

	for (let index = randomized.length - 1; index > 0; index--) {
		const swapIndex = Math.floor(random() * (index + 1));
		[randomized[index], randomized[swapIndex]] = [randomized[swapIndex], randomized[index]];
	}

	return randomized;
}
