
const Button = ({text, type}) => {

    const typeStyles = {
        success: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100",
        warning: "bg-amber-500 hover:bg-amber-600 shadow-amber-100",
        danger: "bg-rose-600 hover:bg-rose-700 shadow-rose-100"
    };

    return (
        <button type="button"
               className={`px-3.5 py-2 text-white text-sm font-semibold 
               cursor-pointer border
                border-blue-600 rounded-md transition-colors 
                focus:outline-none focus-visible:ring-2
                 focus-visible:ring-blue-500 ${typeStyles[type] ||
typeStyles.success}`}>
               {text}
        </button>
    )
}

export default Button;