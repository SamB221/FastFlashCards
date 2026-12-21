import { Link } from 'react-router-dom';

const variants = {
    primary: 'text-white bg-brand hover:bg-brand-hover active:bg-brand-pressed',
    danger: 'text-white bg-[#f00] hover:bg-[#c41e1e] active:bg-[#802727]',
    ai: 'border-[1.5px] border-[#333] bg-[#ddcbff] text-[#262626] hover:bg-[#cdb3fa]',
    mint: 'border-[1.5px] border-[#333] bg-[#c0ead3] text-[#262626] hover:bg-[#a4dfbe]',
};

const sizes = {
    default: 'p-4 text-xl leading-normal',
    action: 'px-5 py-3 text-base font-medium',
    submit: 'my-2 w-full px-5 py-3.5',
};

export default function Button({ variant = 'primary', size = 'default', className = '', to, type = 'button', ...props }) {
    const styles = `rounded-2xl text-center transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;

    return to != null
        ? <Link to={to} className={styles} {...props} />
        : <button type={type} className={styles} {...props} />;
}
