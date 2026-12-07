type Props = {
  type?: 'light' | 'dark'
  height?: number
  width?: number
  text?: 'text-sm' | 'text-lg' | 'text-2xl' | 'text-xl'
}

const CLogoText = ({ type = 'light', height = 52, width = 54, text = 'text-lg' }: Props) => {
  const textColor = type === 'light' ? 'text-secondary' : 'text-white'
  return (
    <div className="inline-flex items-center gap-0">
      {type === 'light' ? (
        <svg
          width={width}
          height={height}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M27.2 10.6C25.1 7.8 21.8 6 18 6C11.3726 6 6 11.3726 6 18C6 24.6274 11.3726 30 18 30C21.8 30 25.1 28.2 27.2 25.4L22.9 22.2C21.7 23.7 20 24.7 18 24.7C14.3 24.7 11.3 21.7 11.3 18C11.3 14.3 14.3 11.3 18 11.3C20 11.3 21.7 12.3 22.9 13.8L27.2 10.6Z"
            fill="#2457D6"
          ></path>
          <path
            d="M18 12.8V18L22.2 20.4"
            stroke="#172B4D"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <circle cx="18" cy="18" r="1.8" fill="#19B88A"></circle>
        </svg>
      ) : (
        <svg
          width={width}
          height={height}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M27.2 10.6C25.1 7.8 21.8 6 18 6C11.3726 6 6 11.3726 6 18C6 24.6274 11.3726 30 18 30C21.8 30 25.1 28.2 27.2 25.4L22.9 22.2C21.7 23.7 20 24.7 18 24.7C14.3 24.7 11.3 21.7 11.3 18C11.3 14.3 14.3 11.3 18 11.3C20 11.3 21.7 12.3 22.9 13.8L27.2 10.6Z"
            fill="#FFFFFF"
          ></path>
          <path
            d="M18 12.8V18L22.2 20.4"
            stroke="#70A5FF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <circle cx="18" cy="18" r="1.8" fill="#19B88A"></circle>
        </svg>
      )}
      <span
        className={` ${text} ${textColor} tracking-tight lowercase font-bold`}
      >
        clockit
      </span>
    </div>
  )
}

export default CLogoText
