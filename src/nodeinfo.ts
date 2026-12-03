export type NodeInfo = NodeInfoV1 | NodeInfoV1_1 | NodeInfoV2 | NodeInfoV2_1;

type Software = {
	// In v1 and v1.1, this is an enum
	// Starting in v2, it accepts any string matching `/^[a-z0-9-]+$/`
	name: string;
	version: string;
};

type Supported = {
	inbound: string[];
	outbound: string[];
};

type Usage = {
	user: {
		total: number;
		activeHalfyear: number;
		activeMonth: number;
	};
	localPosts: number;
	localComments: number;
};

export type NodeInfoV2_1 = Omit<NodeInfoV2, "version" | "software"> & {
	version: "2.1";
	software: Software & {
		repository: string;
		homepage: string;
	};
};

export type NodeInfoV2 = Omit<NodeInfoV1_1, "version" | "protocols"> & {
	version: "2.0";
	protocols: string[];
};

export type NodeInfoV1_1 = Omit<NodeInfoV1, "version"> & { version: "1.1" };

export type NodeInfoV1 = {
	version: "1.0";
	software: Software;
	protocols: Supported;
	services: Supported;
	openRegistrations: boolean;
	usage: Usage;
	metadata: Record<string, unknown>;
};
