import { Link } from 'react-router-dom';

const variants = {
    primary: 'bg-brand hover:bg-brand-hover active:bg-brand-pressed',
    danger: 'bg-[#f00] hover:bg-[#c41e1e] active:bg-[#802727]',
    ai: 'bg-(--purplePrimary) hover:bg-(--purpleSecondary) active:bg-(--purpleTernary)',
    neutral: 'bg-nav hover:bg-nav-hover',
};

const sizes = {
    default: 'p-4 text-xl leading-normal',
    upload: 'px-6 py-5 text-base',
    toolbar: 'pointer-events-auto p-4 text-xl leading-normal max-[601px]:p-2.5 max-[601px]:text-xs',
    submit: 'my-2 w-full px-5 py-3.5',
};

export default function Button({ variant = 'primary', size = 'default', className = '', to, type = 'button', ...props }) {
    const styles = `rounded-2xl text-center text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;

    return to != null
        ? <Link to={to} className={styles} {...props} />
        : <button type={type} className={styles} {...props} />;
}
