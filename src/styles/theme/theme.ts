import { createTheme, type MantineColorsTuple } from "@mantine/core";


// blue primary color
const primaryColor: MantineColorsTuple = [
  '#e9f2ff',
  '#d5e0fc',
  '#a9bef2',
  '#7b9ae9',
  '#547ce1',
  '#3b68dd',
  '#2457d6', // main
  '#1e4fc3',
  '#1546b0',
  '#013c9c',
]


// dark blue (secondary color)
const secondaryColor: MantineColorsTuple = [
  '#eff3fa',
  '#dde4ef',
  '#b7c6e0',
  '#8fa7d2',
  '#6d8cc7',
  '#587bc0',
  '#4c73be',
  '#3d62a8',
  '#345796',
  '#172b4d', // main
] 

// success color (green)
const mySuccess: MantineColorsTuple = [
  '#edfdf3',
  '#daf8e5',
  '#aff1c7',
  '#82eba7',
  '#5fe58c',
  '#4ae27b',
  '#3ee071',
  '#31c760',
  '#27b154',
  '#16a34a', // main,
]

// warning color (yellow)
const myWarning: MantineColorsTuple = [
  '#fff7e2',
  '#ffedcd',
  '#fcd99e',
  '#f9c46b',
  '#f7b23f',
  '#f6a724', 
  '#f59e0b',// main
  '#da8c04',
  '#c37c00',
  '#a96a00',
]

// error color (red)
const myError: MantineColorsTuple = [
  '#ffeaea',
  '#fdd5d5',
  '#f2a9a9',
  '#ea7a7a',
  '#e25252',
  '#de3939',
  '#dc2626', // main
  '#c41e1f',
  '#b0171a',
  '#9a0a14',
]

const accentColor: MantineColorsTuple = [
  '#e7fef8',
  '#d5f9ef',
  '#abf2de',
  '#7eeccb',
  '#5ae6bc',
  '#44e2b2',
  '#37e1ad',
  '#27c797',
  '#19b88a', // main
  '#009a71',
]


// background color
const myBackground: MantineColorsTuple = [
  '#f8fafc',
  '#e2e7eb',
  '#c0ccd9',
  '#9bb1c8',
  '#7c99b8',
  '#698bb0',
  '#5e83ad',
  '#4e7198',
  '#436488',
  '#345779',
]

const softBlue: MantineColorsTuple = [
  '#e5f3ff',
  '#cde1ff',
  '#9ac0ff',
  '#70a5ff', // main
  '#3880fe',
  '#1d6efe',
  '#0964ff',
  '#0054e4',
  '#004acd',
  '#0040b5',
]




const theme = createTheme({
  fontFamily: 'Inter, sans-serif',
  colors: {
    primaryColor,
    secondaryColor,
    success: mySuccess,
    warning: myWarning,
    error: myError,
    accent: accentColor,
    background: myBackground,
    softBlue: softBlue,
  },
  primaryColor: 'primaryColor',
})

export default theme;