document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Definir o ano atual no rodapé ---
    document.getElementById('year').textContent = new Date().getFullYear();

    // --- 2. Alternar menu móvel ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Fechar o menu móvel ao clicar em um link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // --- 3. Alternar Modo Escuro ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle');
    const mobileThemeIcon = document.getElementById('mobile-theme-icon');

    // Verifica se há preferências de tema salvas ou use as preferências do sistema
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        updateIcons(true);
    } else {
        document.documentElement.classList.remove('dark');
        updateIcons(false);
    }

    function updateIcons(isDark) {
        const iconClass = isDark ? 'ph-sun' : 'ph-moon';
        const oldIconClass = isDark ? 'ph-moon' : 'ph-sun';
        
        if(themeIcon) {
            themeIcon.classList.remove(oldIconClass);
            themeIcon.classList.add(iconClass);
        }
        if(mobileThemeIcon) {
            mobileThemeIcon.classList.remove(oldIconClass);
            mobileThemeIcon.classList.add(iconClass);
        }
    }

    function toggleTheme() {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
            updateIcons(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
            updateIcons(true);
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
    
    if (mobileThemeToggleBtn) {
        mobileThemeToggleBtn.addEventListener('click', toggleTheme);
    }

    // --- 4. API de Busca de Produtos e Renderização do Carrossel ---
    const productsContainer = document.getElementById('products-container');
    
    async function fetchProducts() {
        try {
            // Usando DummyJSON para eletrônicos/laptops
            const response = await fetch('https://dummyjson.com/products/category/laptops?limit=8');
            const data = await response.json();
            
            if (data && data.products) {
                renderProducts(data.products);
                initSwiper();
            }
        } catch (error) {
            console.error('Error fetching products:', error);
            productsContainer.innerHTML = '<div class="text-red-500 w-full text-center p-8">Erro ao carregar os produtos. Tente novamente mais tarde.</div>';
        }
    }

    function renderProducts(products) {
        productsContainer.innerHTML = ''; //Limpa esqueletos ou conteúdo anterior
        
        products.forEach(product => {
            // Format price to BRL just for display
            const priceBRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price * 5); // Simula o valor em BRL
            
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            slide.innerHTML = `
                <div class="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-700 transition-all duration-300 flex flex-col h-full">
                    <div class="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-700 flex items-center justify-center p-4">
                        <img src="${product.thumbnail}" alt="${product.title}" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500">
                        <div class="absolute top-2 right-2 bg-brand-500 text-white text-xs font-bold px-2 py-1 rounded">Promoção</div>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="text-lg font-bold mb-2 line-clamp-2" title="${product.title}">${product.title}</h4>
                        <div class="mb-4 text-brand-600 dark:text-brand-400 font-extrabold text-xl">
                            ${priceBRL}
                        </div>
                        <div class="mt-auto">
                            <button class="w-full bg-slate-900 hover:bg-brand-600 dark:bg-white dark:text-slate-900 dark:hover:bg-brand-500 dark:hover:text-white text-white font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2">
                                <i class="ph-bold ph-shopping-cart"></i> Comprar
                            </button>
                        </div>
                    </div>
                </div>
            `;
            productsContainer.appendChild(slide);
        });
    }

    function initSwiper() {
        new Swiper('.product-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: false,
            navigation: {
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
                1280: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                },
            }
        });
    }

    // Iniciar busca de produtos ao carregar a página
    fetchProducts();
});
