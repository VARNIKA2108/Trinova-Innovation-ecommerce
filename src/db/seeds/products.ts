import { db } from '@/db';
import { products } from '@/db/schema';

async function main() {
    const sampleProducts = [
        {
            name: 'Safety Helmet',
            description: 'Hard Hat Construction Helmet designed for maximum head protection in industrial and construction environments. Features a high-density polyethylene shell that meets ANSI Z89.1 standards. The 6-point suspension system provides superior comfort and impact absorption. Adjustable ratchet mechanism ensures a secure fit for all head sizes. UV-resistant material prevents degradation from sun exposure. Includes ventilation slots for improved airflow during extended wear. Rain gutter channels water away from face and neck. Compatible with various accessories including face shields, earmuffs, and chin straps. Suitable for construction sites, manufacturing facilities, and mining operations.',
            price: 45.00,
            category: 'Head Protection',
            imageUrl: '',
            stock: 150,
            featured: 1,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'Safety Goggles',
            description: 'Anti-Fog Safety Goggles with UV Protection engineered for clear vision in demanding work environments. Features advanced anti-fog coating that prevents lens condensation during temperature changes and physical exertion. Polycarbonate lenses provide 99.9% UV protection and meet ANSI Z87.1+ impact resistance standards. Soft, flexible frame creates a comfortable seal around eyes while allowing use with prescription glasses. Indirect ventilation system promotes airflow while protecting against dust and chemical splashes. Scratch-resistant coating extends lens life. Adjustable elastic strap ensures secure fit. Ideal for laboratory work, woodworking, metalworking, and chemical handling. Lightweight design reduces fatigue during extended wear.',
            price: 25.00,
            category: 'Eye Protection',
            imageUrl: '',
            stock: 200,
            featured: 0,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'Safety Gloves',
            description: 'Cut Resistant Work Gloves manufactured with high-performance HPPE fiber blend providing ANSI Level A4 cut resistance. Polyurethane palm coating delivers excellent grip in wet and dry conditions while maintaining dexterity for precision tasks. Seamless knit construction eliminates irritation points and enhances comfort. Breathable back-of-hand material prevents heat buildup during extended use. Form-fitting design allows full range of motion for detailed work. Reinforced fingertips increase durability in high-wear areas. Machine washable for easy maintenance. CE certified and compliant with EN 388 standards. Perfect for glass handling, metal fabrication, automotive assembly, and warehousing operations. Available in multiple sizes for optimal fit.',
            price: 18.00,
            category: 'Hand Protection',
            imageUrl: '',
            stock: 300,
            featured: 1,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'High-Vis Vest',
            description: 'Reflective Safety Vest constructed with fluorescent polyester fabric for maximum visibility in low-light conditions. Features 2-inch wide silver reflective tape in 360-degree configuration meeting ANSI/ISEA 107 Class 2 standards. Hook-and-loop front closure allows quick donning and removal. Breathable mesh back panel promotes air circulation in warm environments. Two large interior pockets provide storage for personal items and tools. Adjustable side straps ensure proper fit over various clothing layers. Fabric is fade-resistant and maintains brightness after repeated washing. Lightweight design doesn\'t restrict movement or add bulk. Essential for roadwork, construction sites, warehouses, and emergency response. Suitable for workers, supervisors, and visitors requiring high-visibility identification.',
            price: 22.00,
            category: 'Body Protection',
            imageUrl: '',
            stock: 180,
            featured: 0,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'Safety Boots',
            description: 'Steel Toe Work Boots engineered for comprehensive foot protection in hazardous environments. ASTM F2413-18 certified steel toe cap withstands 75 pounds of impact and 2,500 pounds of compression. Full-grain leather upper provides durability and water resistance. Electrical hazard protection rated to 18,000 volts in dry conditions. Oil and slip-resistant rubber outsole with deep lugs ensures stability on various surfaces. Puncture-resistant steel midsole protects against sharp objects penetrating through the sole. Cushioned insole and padded collar deliver all-day comfort. Moisture-wicking lining keeps feet dry during extended wear. Goodyear welt construction allows for resoling and extended boot life. Ideal for construction, manufacturing, utilities, and industrial maintenance applications.',
            price: 120.00,
            category: 'Foot Protection',
            imageUrl: '',
            stock: 80,
            featured: 1,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'First Aid Kit',
            description: 'Comprehensive Workplace First Aid Kit designed to meet OSHA and ANSI standards for facilities up to 50 employees. Contains 247 essential items including adhesive bandages, gauze pads, trauma dressings, antiseptic wipes, burn gel, eye wash, and emergency blanket. Organized in a durable, wall-mountable plastic case with clear labeling for quick access during emergencies. Includes CPR face shield, scissors, tweezers, and disposable gloves. Refillable compartments make restocking simple and cost-effective. Waterproof seal protects contents from moisture and contamination. Detailed first aid guide provides step-by-step instructions for common workplace injuries. Suitable for offices, warehouses, construction sites, and manufacturing facilities. Regular inspection checklist included for compliance tracking.',
            price: 65.00,
            category: 'Emergency Equipment',
            imageUrl: '',
            stock: 100,
            featured: 0,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'Fire Extinguisher',
            description: 'ABC Type Fire Extinguisher 5lb rated for Class A, B, and C fires providing versatile fire suppression capability. UL-rated 3-A:40-B:C with monoammonium phosphate dry chemical agent effective on wood, paper, flammable liquids, and electrical fires. Corrosion-resistant aluminum cylinder with powder-coated finish ensures longevity. Easy-to-read pressure gauge indicates charge status at a glance. Pull pin and squeeze lever operation allows rapid deployment during emergencies. Discharge range of 10-20 feet provides safe distance from fire source. Includes wall-mounting bracket for accessible storage. Rechargeable unit can be professionally serviced after use. Meets OSHA, NFPA, and Coast Guard requirements. Essential for commercial buildings, workshops, vehicles, and residential garages. 6-year manufacturer warranty with inspection tag.',
            price: 55.00,
            category: 'Emergency Equipment',
            imageUrl: '',
            stock: 60,
            featured: 1,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'Safety Harness',
            description: 'Full Body Fall Protection Harness engineered for maximum worker safety at elevated work sites. ANSI Z359.11 and CSA Z259.10 certified with 5-point adjustment system ensuring proper fit for users 130-310 pounds. Heavy-duty polyester webbing with reinforced stitching at all stress points. Dorsal D-ring attachment point rated for 5,000 pounds connects to fall arrest systems. Quick-connect chest and leg buckles allow fast donning and doffing. Padded shoulder, back, and leg straps provide comfort during extended suspension. Built-in lanyard keeper prevents trip hazards. Sub-pelvic strap enhances suspension trauma relief. High-visibility color with reflective accents improves worker identification. Suitable for construction, roofing, telecommunications tower work, and confined space entry. Inspection card tracks maintenance history.',
            price: 150.00,
            category: 'Body Protection',
            imageUrl: '',
            stock: 50,
            featured: 0,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'Ear Protection',
            description: 'Noise Reduction Earmuffs providing superior hearing protection with 31 dB NRR (Noise Reduction Rating) meeting ANSI S3.19 standards. Twin-cup design features acoustic foam and liquid-filled cushions for maximum sound attenuation across all frequencies. Adjustable padded headband distributes pressure evenly for extended wearing comfort. Soft, replaceable ear cushions create an effective seal around ears. Low-profile design allows compatibility with hard hats and safety glasses. Folding construction enables compact storage and portability. Durable ABS plastic cups withstand impacts and rough handling. Ideal for shooting ranges, airports, manufacturing plants, construction sites, and landscaping operations. Color-coded for easy identification in multi-user environments. Suitable for noise levels up to 105 dB.',
            price: 28.00,
            category: 'Hearing Protection',
            imageUrl: '',
            stock: 220,
            featured: 0,
            createdAt: new Date().toISOString(),
        },
        {
            name: 'Respirator',
            description: 'N95 Respiratory Protection Mask certified by NIOSH to filter at least 95% of airborne particles including dust, mists, and non-oil based particles. Multi-layer filtration system combines electrostatic and mechanical filtration for superior particle capture. Contoured design with adjustable nose clip ensures proper facial seal and reduces fogging when wearing safety glasses. Dual elastic head straps provide secure fit without ear loops. Cushioned nose foam enhances comfort and prevents pressure points during extended use. Exhalation valve reduces heat buildup and moisture inside mask. Latex-free materials prevent allergic reactions. Individually wrapped for hygiene and portability. Suitable for construction, demolition, healthcare, laboratory work, and wildfire smoke protection. Not for use with oil-based aerosols or in oxygen-deficient atmospheres.',
            price: 35.00,
            category: 'Respiratory Protection',
            imageUrl: '',
            stock: 250,
            featured: 0,
            createdAt: new Date().toISOString(),
        },
    ];

    await db.insert(products).values(sampleProducts);
    
    console.log('✅ Products seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});