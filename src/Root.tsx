import React from 'react';
import {Composition} from 'remotion';
import {Parkir} from './Parkir';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="Parkir"
				component={Parkir}
				durationInFrames={2055}
				fps={30}
				width={1280}
				height={720}
				defaultProps={{}}
			/>
		</>
	);
};
