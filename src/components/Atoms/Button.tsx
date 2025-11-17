import React from 'react';
import {Text, TouchableOpacity} from 'react-native';

export type ButtonSize = 'small' | 'medium' | 'large';

export interface IBoutton {
	title: string;
	color: string;
	size: ButtonSize;
	onClick: () => void;
}

export const Button: React.FC<IBoutton> = ({title, color, size, onClick}) => {
	return (
		<TouchableOpacity
			onPress={onClick}
			style={[
				size === 'small' ?  {width: 100, height: 40} :
				size === 'medium' ? {width: 150, height: 60} :
				{width: 200, height: 80},
				{backgroundColor: color}
			]}
		>
			<Text>{title}</Text>
		</TouchableOpacity>
	);
};



export default Button;

