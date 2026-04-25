import { ExternalLink, MoreHorizontal } from 'lucide-react';
import '../css/componentCss/sponserSideBar.css';

const SponserSideBar = () => {
    const sponserLinks = [
        {
            id: 1,
            img: 'https://www.fashiongonerogue.com/wp-content/uploads/2023/04/Dior-Store.jpg',
            title: 'Dior',
            description: 'dior.com',
            link: 'https://www.dior.com/en_in/fashion/womens-fashion/ready-to-wear/all-ready-to-wear'
        },
        {
            id: 2,
            img: 'https://www.fashiongonerogue.com/wp-content/uploads/2023/07/Burberry-Winter-2023-Campaign.jpg',
            title: 'Burberry',
            description: 'burberry.com',
            link: 'https://in.burberry.com/'
        },
        {
            id: 3,
            img: 'https://www.fashiongonerogue.com/wp-content/uploads/2023/07/Chanel-Pre-Collection-Fall-2023-Campaign.jpg',
            title: 'Chanel',
            description: 'chanel.com',
            link: 'https://www.chanel.com/in/'
        }
    ];

    return (
        <div className="sponsored-container">
            <div className="sponsored-header">
                <h3>Sponsored</h3>
                <button className="sponsored-options">
                    <MoreHorizontal size={18} />
                </button>
            </div>

            <div className="sponsored-list">
                {sponserLinks.map((item) => (
                    <a 
                        key={item.id} 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="sponsored-item"
                    >
                        <div className="sponsored-img-wrapper">
                            <img src={item.img} alt={item.title} />
                        </div>
                        
                        <div className="sponsored-info">
                            <div className="sponsored-title-row">
                                <h4 className="sponsored-title">{item.title}</h4>
                                <ExternalLink size={12} className="link-icon" />
                            </div>
                            <p className="sponsored-desc">{item.description}</p>
                        </div>
                    </a>
                ))}
            </div>

            <hr className="sponsored-divider" />
            
            <div className="sponsored-footer-links">
                <span>Privacy</span> · <span>Terms</span> · <span>Advertising</span> · <span>Cookies</span> · <span>MoonMedia © 2026</span>
            </div>
        </div>
    );
};

export default SponserSideBar;