const theme = document.getElementById('theme');

theme.addEventListener('change', () => {

    if (theme.value === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }   
});

// Set the initial theme based on localStorage
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark');
    theme.value = 'dark';
} else {
    document.documentElement.classList.remove('dark');
    theme.value = 'light';
}