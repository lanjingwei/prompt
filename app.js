// ==================== 数据结构定义 ====================

const DATA = {
    // 图片模式 - 摄影风格
    photographyStyles: [
        { zh: '人像摄影', en: 'Portrait Photography' },
        { zh: '风光摄影', en: 'Landscape Photography' },
        { zh: '街头摄影', en: 'Street Photography' },
        { zh: '微距摄影', en: 'Macro Photography' },
        { zh: '黑白摄影', en: 'Black and White Photography' },
        { zh: '胶片摄影', en: 'Film Photography' },
        { zh: 'HDR摄影', en: 'HDR Photography' },
        { zh: '长曝光', en: 'Long Exposure' },
        { zh: '建筑摄影', en: 'Architectural Photography' },
        { zh: '产品摄影', en: 'Product Photography' },
        { zh: '时尚摄影', en: 'Fashion Photography' },
        { zh: '纪实摄影', en: 'Documentary Photography' },
        { zh: '美食摄影', en: 'Food Photography' },
        { zh: '野生动物摄影', en: 'Wildlife Photography' },
        { zh: '星空摄影', en: 'Astrophotography' },
        { zh: '水下摄影', en: 'Underwater Photography' }
    ],
    
    // 图片模式 - 艺术风格
    artStyles: [
        { zh: '写实主义', en: 'Photorealistic' },
        { zh: '油画', en: 'Oil Painting' },
        { zh: '水彩', en: 'Watercolor' },
        { zh: '赛博朋克', en: 'Cyberpunk' },
        { zh: '蒸汽波', en: 'Vaporwave' },
        { zh: '极简主义', en: 'Minimalist' },
        { zh: '动漫/二次元', en: 'Anime Style' },
        { zh: '像素艺术', en: 'Pixel Art' },
        { zh: '3D渲染', en: '3D Render' },
        { zh: '概念艺术', en: 'Concept Art' },
        { zh: '漫画风格', en: 'Comic Book Style' },
        { zh: '插画', en: 'Illustration' },
        { zh: '超现实主义', en: 'Surrealism' },
        { zh: '印象派', en: 'Impressionism' },
        { zh: '抽象艺术', en: 'Abstract Art' }
    ],
    
    // 图片模式 - 拍摄角度（大师级）
    cameraAngles: [
        { zh: '平视/视平线', en: 'Eye Level / Horizon Line' },
        { zh: '鸟瞰/上帝视角', en: "Bird's Eye View / God View" },
        { zh: '俯拍/高角度', en: 'High Angle / Top Down' },
        { zh: '仰拍/低角度', en: 'Low Angle / Worm\'s Eye' },
        { zh: '荷兰角/倾斜', en: 'Dutch Angle / Canted' },
        { zh: '超广角', en: 'Ultra Wide Angle' },
        { zh: '长焦压缩', en: 'Telephoto Compression' },
        { zh: '鱼眼视角', en: 'Fisheye Perspective' },
        { zh: '特写/大特写', en: 'Close-up / Extreme Close-up' },
        { zh: '中景', en: 'Medium Shot' },
        { zh: '全景/远景', en: 'Wide Shot / Long Shot' },
        { zh: '过肩镜头', en: 'Over-the-Shoulder' },
        { zh: '第一人称POV', en: 'First Person POV' },
        { zh: '第三人称跟随', en: 'Third Person Follow' },
        { zh: '对称构图', en: 'Symmetrical Composition' },
        { zh: '三分法构图', en: 'Rule of Thirds' },
        { zh: '黄金分割', en: 'Golden Ratio' },
        { zh: '框架构图', en: 'Framing Composition' }
    ],
    
    // 图片模式 - 光影效果（大师级）
    lighting: [
        { zh: '自然光/漫射光', en: 'Natural Light / Diffused Light' },
        { zh: '金色时刻/魔法时刻', en: 'Golden Hour / Magic Hour' },
        { zh: '蓝调时刻', en: 'Blue Hour' },
        { zh: '伦勃朗光', en: 'Rembrandt Lighting' },
        { zh: '蝴蝶光/派拉蒙光', en: 'Butterfly Lighting / Paramount' },
        { zh: '环形光', en: 'Loop Lighting' },
        { zh: '分割光', en: 'Split Lighting' },
        { zh: '三点布光', en: 'Three-Point Lighting' },
        { zh: '单点光源', en: 'Single Light Source' },
        { zh: '柔光箱/柔光', en: 'Softbox / Soft Light' },
        { zh: '硬光/直射光', en: 'Hard Light / Direct Light' },
        { zh: '背光/轮廓光', en: 'Backlight / Rim Light' },
        { zh: '逆光剪影', en: 'Contre-jour Silhouette' },
        { zh: '侧光/戏剧光', en: 'Side Lighting / Dramatic' },
        { zh: '顶光', en: 'Top Lighting' },
        { zh: '底光', en: 'Bottom Lighting' },
        { zh: '霓虹灯光', en: 'Neon Lighting' },
        { zh: '体积光/丁达尔效应', en: 'Volumetric Light / God Rays' },
        { zh: '环境光遮蔽', en: 'Ambient Occlusion' },
        { zh: '全局光照', en: 'Global Illumination' },
        { zh: '月光', en: 'Moonlight' },
        { zh: '烛光', en: 'Candlelight' },
        { zh: '镜面反射', en: 'Specular Reflection' },
        { zh: '色温对比', en: 'Color Temperature Contrast' }
    ],
    
    // 图片模式 - 画质参数
    quality: [
        { zh: '高清4K', en: '4K Resolution' },
        { zh: '超高清8K', en: '8K Resolution' },
        { zh: '高度细节', en: 'Highly Detailed' },
        { zh: '超精细', en: 'Ultra Detailed' },
        { zh: '锐利对焦', en: 'Sharp Focus' },
        { zh: '专业级', en: 'Professional Quality' },
        { zh: '杰作', en: 'Masterpiece' },
        { zh: 'Unreal引擎5', en: 'Unreal Engine 5' },
        { zh: 'Octane渲染器', en: 'Octane Render' },
        { zh: 'V-Ray渲染', en: 'V-Ray' },
        { zh: 'ArtStation热门', en: 'Trending on ArtStation' },
        { zh: 'Behance精选', en: 'Featured on Behance' },
        { zh: '超写实', en: 'Hyper Realistic' },
        { zh: '摄影级', en: 'Photography Grade' }
    ],
    
    // 图片模式 - 色彩氛围
    colorMood: [
        { zh: '鲜艳色彩', en: 'Vibrant Colors' },
        { zh: '柔和色调', en: 'Soft Colors' },
        { zh: '高对比度', en: 'High Contrast' },
        { zh: '低饱和度', en: 'Desaturated' },
        { zh: '暖色调', en: 'Warm Tones' },
        { zh: '冷色调', en: 'Cool Tones' },
        { zh: '单色', en: 'Monochrome' },
        { zh: '电影调色', en: 'Cinematic Color Grading' },
        { zh: '复古色调', en: 'Vintage Colors' },
        { zh: '霓虹色彩', en: 'Neon Colors' }
    ],
    
    // 视频模式 - 运镜手法（大师级电影语言）
    cameraMovement: [
        { zh: '推镜/dolly in', en: 'Push In / Dolly In' },
        { zh: '拉镜/dolly out', en: 'Pull Out / Dolly Out' },
        { zh: '摇镜/pan左右', en: 'Pan Left/Right' },
        { zh: '倾斜/tilt上下', en: 'Tilt Up/Down' },
        { zh: '变焦推进/zoom in', en: 'Zoom In' },
        { zh: '变焦拉远/zoom out', en: 'Zoom Out' },
        { zh: '希区柯克推拉/眩晕效果', en: 'Dolly Zoom / Vertigo Effect' },
        { zh: '跟拍/跟随镜头', en: 'Follow Shot / Tracking' },
        { zh: '平行跟拍', en: 'Parallel Tracking' },
        { zh: '环绕/orbit', en: 'Orbit / Circular Movement' },
        { zh: '螺旋上升', en: 'Spiral Up' },
        { zh: '螺旋下降', en: 'Spiral Down' },
        { zh: '摇臂/crane shot', en: 'Crane Shot / Jib' },
        { zh: '升格/上升镜头', en: 'Crane Up / Pedestal Up' },
        { zh: '降格/下降镜头', en: 'Crane Down / Pedestal Down' },
        { zh: '滑轨/slider', en: 'Slider Shot' },
        { zh: '斯坦尼康/steadicam', en: 'Steadicam' },
        { zh: '手持/handheld', en: 'Handheld' },
        { zh: '稳定器/gimbal', en: 'Gimbal Stabilized' },
        { zh: '航拍/drone shot', en: 'Aerial / Drone Shot' },
        { zh: 'FPV穿越机', en: 'FPV Drone' },
        { zh: '360度旋转', en: '360 Degree Rotation' },
        { zh: '一镜到底', en: 'One Take / Long Take' },
        { zh: '甩镜/快速摇镜', en: 'Whip Pan / Swish Pan' },
        { zh: '固定机位', en: 'Static Shot / Locked Off' },
        { zh: '荷兰角旋转', en: 'Dutch Angle Roll' },
        { zh: '晃动镜头', en: 'Shaky Cam' },
        { zh: '缓慢推进', en: 'Slow Push' },
        { zh: '快速推进', en: 'Fast Push' },
        { zh: '组合运镜', en: 'Complex Camera Move' }
    ],
    
    // 视频模式 - 视频风格
    videoStyles: [
        { zh: '电影感', en: 'Cinematic' },
        { zh: '纪录片', en: 'Documentary Style' },
        { zh: '延时摄影', en: 'Time-lapse' },
        { zh: '慢动作', en: 'Slow Motion' },
        { zh: '复古胶片', en: 'Vintage Film' },
        { zh: '音乐视频', en: 'Music Video Style' },
        { zh: '黑白电影', en: 'Black and White Film' },
        { zh: '科幻风格', en: 'Sci-Fi Style' },
        { zh: '动作片', en: 'Action Movie Style' }
    ],
    
    // 视频模式 - 动态效果
    motionEffects: [
        { zh: '缓慢运动', en: 'Slow Motion' },
        { zh: '中速运动', en: 'Normal Speed' },
        { zh: '快速运动', en: 'Fast Motion' },
        { zh: '运动模糊', en: 'Motion Blur' },
        { zh: '景深变化', en: 'Depth of Field Shift' },
        { zh: '颜色分级', en: 'Color Grading' },
        { zh: '镜头光晕', en: 'Lens Flare' },
        { zh: '颗粒感', en: 'Film Grain' }
    ]
};

// 文生图模板库 - 完整提示词案例
const IMAGE_TEMPLATES = [
    // 人像摄影类
    { 
        id: 'img-1', 
        category: 'portrait', 
        title: { zh: '商业职业人像', en: 'Professional Business Portrait' }, 
        description: { zh: '适合LinkedIn、企业官网的专业形象照', en: 'Perfect for LinkedIn and corporate websites' }, 
        prompt: {
            zh: '自信的企业高管商业人像照片，穿着优雅的商务正装，工作室柔光箱打光，中性灰色背景，眼神锐利聚焦，专业化妆和发型设计，使用85mm镜头拍摄，f/2.8光圈，干净利落的造型，企业摄影风格，高分辨率8K，专业形象照',
            en: 'Professional business portrait of a confident executive, wearing elegant business attire, studio lighting with softbox, neutral gray background, sharp focus on eyes, professional makeup and hair styling, shot with 85mm lens, f/2.8 aperture, clean and polished look, corporate photography style, high resolution 8K, professional headshot'
        }
    },
    { 
        id: 'img-2', 
        category: 'portrait', 
        title: { zh: '电影感艺术肖像', en: 'Cinematic Art Portrait' }, 
        description: { zh: '伦勃朗光影，电影级质感', en: 'Rembrandt lighting with cinematic quality' }, 
        prompt: {
            zh: '电影感肖像摄影，伦勃朗光在脸颊上形成戏剧性的三角光区，情绪化氛围，黑色电影风格，浅景深，背景虚化，金色时刻暖色调，情感表达，使用老式胶片相机拍摄，模拟胶片颗粒质感，杰作级品质，获奖肖像，面部特征高度细致，专业调色',
            en: 'Cinematic portrait photography, Rembrandt lighting creating dramatic triangle of light on cheek, moody atmosphere, film noir style, shallow depth of field, bokeh background, golden hour warm tones, emotional expression, shot on vintage film camera, analog film grain texture, masterpiece quality, award-winning portrait, highly detailed facial features, professional color grading'
        }
    },
    { 
        id: 'img-3', 
        category: 'portrait', 
        title: { zh: 'Vogue时尚大片', en: 'Vogue Fashion Editorial' }, 
        description: { zh: '高端时尚杂志封面风格', en: 'High-end fashion magazine cover style' }, 
        prompt: {
            zh: 'Vogue杂志高端时尚编辑摄影，魅力模特穿着设计师高定礼服，戏剧化高对比度灯光，大胆妆容和前卫发型，夸张姿势，奢华时尚摄影，工作室专业布光设置，细节锐利，色彩鲜艳，时装周T台风格，由著名时尚摄影师拍摄，时尚杂志热门，8K分辨率',
            en: 'High fashion editorial photography for Vogue magazine, glamorous model in designer couture dress, dramatic lighting with high contrast, bold makeup and avant-garde hairstyle, striking pose, luxury fashion photography, studio setup with professional lighting, sharp details, vibrant colors, fashion week runway style, shot by famous fashion photographer, trending on fashion magazines, 8K resolution'
        }
    },
    { 
        id: 'img-4', 
        category: 'portrait', 
        title: { zh: '黑白胶片肖像', en: 'B&W Film Portrait' }, 
        description: { zh: '经典黑白胶片质感', en: 'Classic black and white film texture' }, 
        prompt: {
            zh: '黑白肖像摄影，使用中画幅胶片相机拍摄，Ilford HP5胶片，分割光技法，高对比度配深色阴影，情感化亲密氛围，颗粒质感，永恒经典风格，聚焦眼神和面部表情，浅景深，模拟摄影美学，艺术肖像，博物馆级输出',
            en: 'Black and white portrait photography, shot on medium format film camera, Ilford HP5 film, split lighting technique, high contrast with deep shadows, emotional and intimate mood, grainy film texture, timeless classic style, focused on eyes and facial expression, shallow depth of field, analog photography aesthetic, fine art portrait, museum quality print'
        }
    },
    { 
        id: 'img-5', 
        category: 'portrait', 
        title: { zh: '金色时刻剪影', en: 'Golden Hour Silhouette' }, 
        description: { zh: '日落时分的唯美剪影', en: 'Beautiful silhouette at sunset' }, 
        prompt: {
            zh: '金色时刻剪影肖像，主体被温暖的日落光线逆光照射，戏剧化的橙粉色调天空，逆光拍摄技法，平和沉思的氛围，广角构图，自然环境，电影化氛围，暖色温，专业风光摄影，令人惊叹的日落场景，4K画质',
            en: 'Silhouette portrait during golden hour, subject backlit by warm sunset glow, dramatic sky with orange and pink hues, contre-jour lighting technique, peaceful and contemplative mood, wide angle composition, natural environment, cinematic atmosphere, warm color temperature, professional landscape photography, breathtaking sunset scene, 4K quality'
        }
    },
    { 
        id: 'img-6', 
        category: 'portrait', 
        title: { zh: '好莱坞魅力照', en: 'Hollywood Glamour' }, 
        description: { zh: '经典好莱坞蝴蝶光', en: 'Classic Hollywood butterfly lighting' }, 
        prompt: {
            zh: '好莱坞魅力肖像，蝴蝶光在鼻下形成标志性阴影，经典美人摄影，优雅精致的造型，1940年代复古好莱坞风格，完美妆容和发型，奢华造型，柔焦效果，黑白或棕褐色调，永恒优雅，专业摄影棚摄影，让人想起电影黄金时代',
            en: 'Hollywood glamour portrait, butterfly lighting creating signature shadow under nose, classic beauty shot, elegant and sophisticated look, vintage Hollywood style from 1940s, perfect makeup and hair, luxurious styling, soft focus effect, black and white or sepia tone, timeless elegance, professional studio photography, reminiscent of golden age of cinema'
        }
    },
    
    // 风景摄影类
    { 
        id: 'img-7', 
        category: 'landscape', 
        title: { zh: '壮丽自然风光', en: 'Epic Nature Landscape' }, 
        description: { zh: '国家地理级风光摄影', en: 'National Geographic style landscape' }, 
        prompt: {
            zh: '金色时刻壮丽风光摄影，雄伟的雪山山峰，戏剧化的云层和突破云层的阳光，前景有纯净的湖面倒影，广角构图，自然光线，丰富鲜艳的色彩，专业自然摄影，使用高端相机拍摄，超锐利细节，全景视角，8K分辨率，国家地理级品质，获奖风光摄影作品',
            en: 'Breathtaking landscape photography during golden hour, majestic mountains with snow-capped peaks, dramatic clouds with rays of sunlight breaking through, pristine lake reflection in foreground, wide angle composition, natural lighting, rich and vibrant colors, professional nature photography, shot with high-end camera, ultra sharp details, panoramic view, 8K resolution, National Geographic quality, award-winning landscape photograph'
        }
    },
    { 
        id: 'img-8', 
        category: 'landscape', 
        title: { zh: '赛博朋克都市夜景', en: 'Cyberpunk Cityscape' }, 
        description: { zh: '未来科幻城市霓虹夜景', en: 'Futuristic neon city night' }, 
        prompt: {
            zh: '赛博朋克夜晚城市景观，粉色和蓝色霓虹灯光，未来主义摩天大楼配全息广告，雨后街道倒影，天空中飞行的汽车，反乌托邦氛围，长曝光光轨，高对比度和饱和色彩，电影科幻氛围，银翼杀手美学，城市摄影，4K画质，高度细致的建筑',
            en: 'Cyberpunk cityscape at night, neon lights in pink and blue colors, futuristic skyscrapers with holographic advertisements, rain-soaked streets with reflections, flying cars in the sky, dystopian atmosphere, long exposure light trails, high contrast and saturated colors, cinematic sci-fi mood, Blade Runner aesthetic, urban photography, 4K quality, highly detailed architecture'
        }
    },
    { 
        id: 'img-9', 
        category: 'landscape', 
        title: { zh: '银河星空摄影', en: 'Milky Way Astrophotography' }, 
        description: { zh: '璀璨银河与星轨', en: 'Stunning Milky Way and star trails' }, 
        prompt: {
            zh: '银河天文摄影，银河系横跨夜空，星轨形成圆形图案，前景有孤独的树或山剪影，长曝光摄影，深空繁星，无光污染，清澈大气，宇宙之美，专业天文摄影，使用广角镜头拍摄，低噪点，高度细致的星星，14mm f/2.8，ISO 3200，30秒曝光',
            en: 'Astrophotography of the Milky Way galaxy stretching across night sky, star trails creating circular patterns, silhouette of lone tree or mountain in foreground, long exposure photography, deep space stars, no light pollution, clear atmosphere, cosmic beauty, professional astronomy photography, captured with wide angle lens, low noise, highly detailed stars, 14mm f/2.8, ISO 3200, 30 second exposure'
        }
    },
    { 
        id: 'img-10', 
        category: 'landscape', 
        title: { zh: '蓝调时刻城市', en: 'Blue Hour Cityscape' }, 
        description: { zh: '黄昏时分的梦幻城市', en: 'Dreamy city at twilight' }, 
        prompt: {
            zh: '蓝调时刻城市景观摄影，黄昏时分天空变成深蓝色，城市灯光开始亮起，自然光和人工光的完美平衡，现代摩天大楼和建筑，平静祥和的氛围，专业城市摄影，柔和均匀的光线，长曝光平滑云彩或水面，玻璃建筑中的倒影，色温约8000K，三脚架拍摄，高动态范围',
            en: 'Blue hour cityscape photography, twilight time when sky turns deep blue, city lights beginning to glow, perfect balance between natural and artificial light, modern skyscrapers and architecture, calm and peaceful atmosphere, professional urban photography, soft and even lighting, long exposure for smooth water or clouds, reflections in glass buildings, color temperature around 8000K, tripod shot, high dynamic range'
        }
    },
    { 
        id: 'img-11', 
        category: 'landscape', 
        title: { zh: '神秘雾境森林', en: 'Mystical Misty Forest' }, 
        description: { zh: '晨雾中的魔幻森林', en: 'Magical forest in morning mist' }, 
        prompt: {
            zh: '神秘森林景观配晨雾，体积光透过高大树木，空灵梦幻的氛围，柔和漫射的自然光，长满青苔的地面和古树，童话氛围，冷色调电影调色，浅景深，平和宁静的感觉，自然摄影，雾气创造景深层次，神秘氛围，高分辨率细节',
            en: 'Mystical forest landscape with morning mist, volumetric light rays filtering through tall trees, ethereal and dreamlike atmosphere, soft diffused natural light, mossy ground and ancient trees, fairy tale mood, cinematic color grading with cool tones, shallow depth of field, peaceful and tranquil feeling, nature photography, fog creating layers of depth, mysterious ambiance, high resolution details'
        }
    },
    { 
        id: 'img-12', 
        category: 'landscape', 
        title: { zh: '航拍鸟瞰景观', en: 'Aerial Bird\'s Eye View' }, 
        description: { zh: '无人机俯拍大地纹理', en: 'Drone shot of landscape patterns' }, 
        prompt: {
            zh: '无人机航拍摄影，鸟瞰正俯视视角，大地的几何图案和纹理，不同颜色的农田，河流或道路形成自然线条，对称构图，抽象景观艺术，俯视视角，鲜艳色彩，专业无人机摄影，大疆Mavic 3，高空拍摄，完美的光线条件，4K视频画质，极简美学',
            en: 'Aerial photography from drone, bird\'s eye view looking straight down, geometric patterns and textures of landscape, agricultural fields in various colors, rivers or roads creating natural lines, symmetrical composition, abstract landscape art, top-down perspective, vivid colors, professional drone photography, DJI Mavic 3, high altitude shot, perfect lighting conditions, 4K video quality, minimalist aesthetic'
        }
    },
    
    // 产品摄影类
    { 
        id: 'img-13', 
        category: 'product', 
        title: { zh: '科技电子产品', en: 'Tech Product Photography' }, 
        description: { zh: 'Apple风格极简产品摄影', en: 'Apple-style minimalist product' }, 
        prompt: {
            zh: '最新款智能手机专业产品摄影，极简纯白色背景，工作室柔光制造柔和阴影，简洁流畅的设计，高端科技产品，45度角拍摄，浅景深，反光表面展现金属质感，商业摄影风格，旗舰级电子设备，产品细节锐利对焦，中性色调，专业摄影棚设置，8K分辨率，广告级品质，苹果产品发布会风格',
            en: 'Professional product photography of latest smartphone, minimalist white background, studio lighting with soft shadows, clean and sleek design, premium tech product, shot from 45-degree angle, shallow depth of field, reflective surface, commercial photography style, high-end gadget, sharp focus on product details, neutral color palette, professional studio setup, 8K resolution, advertising quality'
        }
    },
    { 
        id: 'img-14', 
        category: 'product', 
        title: { zh: '精致美食摄影', en: 'Gourmet Food Photography' }, 
        description: { zh: '米其林级美食摆盘', en: 'Michelin-star food presentation' }, 
        prompt: {
            zh: '精致法式主菜美食摄影，白色骨瓷盘上的艺术摆盘，自然窗光营造柔和阴影，浅景深，新鲜食材配鲜艳色彩，热气从菜肴中升起，新鲜香草点缀，质朴木桌背景，俯拍视角，专业厨师食物造型，诱人垂涎的呈现，米其林餐厅级品质，微距细节，50mm镜头f/1.8，美食杂志封面',
            en: 'Gourmet French main course photography, exquisite plating on white porcelain plate, natural window light creating soft shadows, shallow depth of field, fresh ingredients with vibrant colors, steam rising from hot dish, garnished with fresh herbs, rustic wooden table background, overhead shot, food styling by professional chef, appetizing and mouth-watering presentation, Michelin restaurant quality, macro details, 50mm lens f/1.8'
        }
    },
    { 
        id: 'img-15', 
        category: 'product', 
        title: { zh: '奢华珠宝特写', en: 'Luxury Jewelry Macro' }, 
        description: { zh: '钻石珠宝微距摄影', en: 'Diamond jewelry close-up' }, 
        prompt: {
            zh: '奢华钻石订婚戒指极限微距摄影，戏剧化灯光制造璀璨火花和反射，黑色天鹅绒背景，专业珠宝摄影，高端奢侈品牌，精致细节清晰可见，珍贵宝石，18k白金镶嵌，虚化效果，工作室聚光灯打光，商业广告级品质，超锐利对焦，捕捉钻石每个切面，100mm微距镜头，蒂芙尼或卡地亚风格',
            en: 'Luxury diamond engagement ring photography, extreme macro shot, dramatic lighting creating sparkles and reflections, black velvet background, professional jewelry photography, high-end luxury brand, intricate details visible, precious gemstones, 18k white gold setting, bokeh effect, studio lighting with spotlights, commercial advertising quality, ultra sharp focus, capturing every facet of diamond, 100mm macro lens'
        }
    },
    { 
        id: 'img-16', 
        category: 'product', 
        title: { zh: '高端腕表广告', en: 'Luxury Watch Advertisement' }, 
        description: { zh: '瑞士名表商业大片', en: 'Swiss watch commercial photography' }, 
        prompt: {
            zh: '瑞士机械腕表商业摄影，可见精密机芯结构，纯黑背景戏剧化灯光，手表以优雅角度摆放，金属光泽和反射，蓝宝石水晶玻璃反光，意大利真皮表带纹理，高端制表工艺，精密工程清晰可见，专业产品摄影，劳力士或百达翡丽风格，广告大片级品质，8K微距细节，瑞士制表传统',
            en: 'Swiss mechanical watch commercial photography, visible precision mechanism, dramatic lighting against pure black background, watch positioned at elegant angle, metallic sheen and reflections, sapphire crystal glass reflecting light, Italian leather strap texture, high-end horology, precision engineering visible, professional product photography, Rolex or Patek Philippe style, advertising campaign quality, 8K macro details'
        }
    },
    { 
        id: 'img-17', 
        category: 'product', 
        title: { zh: '高级化妆品', en: 'Premium Cosmetics' }, 
        description: { zh: '时尚美妆产品摄影', en: 'Fashion beauty product photography' }, 
        prompt: {
            zh: '高档法式香水瓶产品摄影，优雅的水晶香水瓶，柔和漫射光线，奢华丝绸面料背景，玫瑰金色调，美容产品商业广告，国际大牌化妆品品牌，简洁精致的构图，专业美容摄影，迷人优雅的呈现，大理石表面，玫瑰花瓣作为道具，女性化优雅氛围，时尚杂志广告级品质，迪奥或香奈儿风格',
            en: 'Premium French perfume bottle photography, elegant crystal perfume bottle, soft diffused lighting, luxurious background with silk fabric, rose gold color scheme, beauty product commercial, international luxury cosmetics brand, clean and sophisticated composition, professional beauty photography, glamorous presentation, marble surface, rose petals as props, feminine and elegant mood, fashion magazine advertisement quality'
        }
    },
    
    // 艺术风格类
    { 
        id: 'img-18', 
        category: 'art', 
        title: { zh: '赛博朋克艺术', en: 'Cyberpunk Art' }, 
        description: { zh: '未来科幻数字艺术', en: 'Futuristic sci-fi digital art' }, 
        prompt: {
            zh: '赛博朋克数字艺术，未来城市景观配高耸的霓虹灯摩天大楼，天空中的飞行器，空中漂浮的全息广告，雨后街道配多彩倒影，反乌托邦氛围，紫色和青色配色方案，高度细致的科幻建筑，机械化角色，银翼杀手灵感，ArtStation热门，概念艺术级品质，电影构图，8K数字绘画',
            en: 'Cyberpunk digital art, futuristic cityscape with towering neon-lit skyscrapers, flying vehicles in the sky, holographic advertisements floating in air, rain-soaked streets with colorful reflections, dystopian atmosphere, purple and cyan color scheme, highly detailed sci-fi architecture, cybernetic characters, Blade Runner inspired, trending on ArtStation, concept art quality, cinematic composition, 8K digital painting'
        }
    },
    { 
        id: 'img-19', 
        category: 'art', 
        title: { zh: '日系动漫插画', en: 'Anime Illustration' }, 
        description: { zh: '精美动漫角色设计', en: 'Beautiful anime character design' }, 
        prompt: {
            zh: '动漫艺术风格插画，美丽的动漫角色配大而富有表现力的眼睛，细致的发丝配鲜艳色彩，日本动画风格，漫画美学，赛璐璐着色技法，动感姿势，细致的服装设计，发光效果，背景有樱花花瓣，吉卜力工作室或新海诚灵感，柔和光线，情感表达，高质量数字艺术，Pixiv热门，杰作级插画',
            en: 'Anime art style illustration, beautiful anime character with large expressive eyes, detailed hair with vibrant colors, Japanese animation style, manga aesthetic, cel-shaded coloring technique, dynamic pose, detailed costume design, glowing effects, sakura petals in background, Studio Ghibli or Makoto Shinkai inspired, soft lighting, emotional expression, high quality digital art, trending on Pixiv, masterpiece illustration'
        }
    },
    { 
        id: 'img-20', 
        category: 'art', 
        title: { zh: '古典油画', en: 'Classical Oil Painting' }, 
        description: { zh: '文艺复兴油画质感', en: 'Renaissance oil painting texture' }, 
        prompt: {
            zh: '文艺复兴风格古典油画，贵族肖像或神话场景，丰富深邃的色彩，可见笔触和质感，明暗对比光线技法，戏剧性阴影，美术级品质，博物馆收藏级艺术品，让人想起伦勃朗或卡拉瓦乔，传统绘画技法，细致构图，暖色调为主，艺术杰作，手绘油画质感，古典艺术美学，原画高分辨率扫描',
            en: 'Classical oil painting in Renaissance style, noble portrait or mythological scene, rich and deep colors, visible brush strokes and texture, chiaroscuro lighting technique, dramatic shadows, fine art quality, museum-worthy artwork, reminiscent of Rembrandt or Caravaggio, traditional painting methods, detailed composition, warm color palette, artistic masterpiece, hand-painted texture, classical art aesthetic, high resolution scan of original painting'
        }
    },
    { 
        id: 'img-21', 
        category: 'art', 
        title: { zh: '水彩艺术', en: 'Watercolor Art' }, 
        description: { zh: '柔美水彩插画', en: 'Soft watercolor illustration' }, 
        prompt: {
            zh: '梦幻花园场景水彩画插画，柔和流畅的色彩自然混合，半透明的水彩渲染，可见白色水彩纸纹理，精致空灵的氛围，手绘感觉，松散富有表现力的笔触，粉彩色调，梦幻浪漫氛围，传统水彩技法，艺术性绘画风格，适合儿童绘本插画，温柔奇幻，美术级品质',
            en: 'Dreamy garden scene watercolor illustration, soft and flowing colors blending together, translucent washes of color, white watercolor paper texture visible, delicate and ethereal mood, hand-painted feel, loose and expressive brush work, pastel color palette, dreamy and romantic atmosphere, traditional watercolor technique, artistic and painterly style, suitable for children\'s book illustration, gentle and whimsical, fine art quality'
        }
    },
    { 
        id: 'img-22', 
        category: 'art', 
        title: { zh: '像素艺术', en: 'Pixel Art' }, 
        description: { zh: '复古8-bit游戏风格', en: 'Retro 8-bit game style' }, 
        prompt: {
            zh: '复古8位或16位电子游戏风格像素艺术，勇士角色冒险场景，有限色板，干净的像素完美边缘，怀旧游戏美学，让人想起经典任天堂或世嘉游戏，等距视角或横版卷轴视角，鲜艳色彩，大块像素清晰可见，复古游戏角色，独立游戏艺术风格，数字艺术，适合游戏精灵图或背景',
            en: 'Pixel art in retro 8-bit or 16-bit video game style, warrior character adventure scene, limited color palette, clean pixel-perfect edges, nostalgic gaming aesthetic, reminiscent of classic Nintendo or Sega games, isometric or side-scrolling perspective, vibrant colors, chunky pixels clearly visible, retro gaming character, indie game art style, digital art, suitable for game sprites or backgrounds'
        }
    },
    { 
        id: 'img-23', 
        category: 'art', 
        title: { zh: '3D概念渲染', en: '3D Concept Render' }, 
        description: { zh: 'C4D高级渲染艺术', en: 'Cinema 4D advanced rendering' }, 
        prompt: {
            zh: '抽象几何造型3D渲染艺术，使用Cinema 4D和Octane渲染器，照片级真实材质和纹理，配上帝之光的体积光，全局光照，次表面散射，反射和折射效果，景深，高度细致的3D模型，简洁现代设计，抽象几何形状组合，粉彩或霓虹配色方案，专业3D艺术，Behance热门作品，商业级渲染品质，4K分辨率',
            en: 'Abstract geometric 3D render art, using Cinema 4D and Octane Render, photorealistic materials and textures, volumetric lighting with god rays, global illumination, subsurface scattering, reflections and refractions, depth of field, highly detailed 3D model, clean and modern design, abstract geometric shapes composition, pastel or neon color scheme, professional 3D art, trending on Behance, commercial quality rendering, 4K resolution'
        }
    },
    { 
        id: 'img-24', 
        category: 'art', 
        title: { zh: '游戏概念设计', en: 'Game Concept Art' }, 
        description: { zh: 'AAA级游戏原画设计', en: 'AAA game concept design' }, 
        prompt: {
            zh: '史诗级奇幻城堡场景游戏概念艺术，AAA级游戏制作环境设计，细致的场景绘画，电影级构图，奇幻或科幻场景，戏剧化灯光和氛围，专业数字绘画，概念艺术家级品质，适合游戏开发使用，史诗般身临其境的世界构建，细致的建筑和景观设计，ArtStation热门作品，大型游戏工作室使用水准，高分辨率数字艺术，绘画风格',
            en: 'Epic fantasy castle scene game concept art, environment design for AAA game production, detailed matte painting, cinematic composition, fantasy setting, dramatic lighting and atmosphere, professional digital painting, concept artist quality, suitable for game development, epic and immersive world-building, detailed architecture and landscape design, trending on ArtStation, used by major game studios, high resolution digital art, painterly style'
        }
    },

    // 建筑摄影类
    { 
        id: 'img-25', 
        category: 'architecture', 
        title: { zh: '现代建筑几何', en: 'Modern Architecture Geometry' }, 
        description: { zh: '极简主义建筑线条', en: 'Minimalist architectural lines' }, 
        prompt: {
            zh: '现代建筑摄影，简洁几何线条和形状，极简主义设计，玻璃幕墙反射天空，对称构图，广角镜头，仰拍视角，钢筋混凝土结构，当代建筑美学，蓝天白云背景，高对比度，专业建筑摄影，清晰锐利，ArchDaily风格，8K分辨率',
            en: 'Modern architecture photography, clean geometric lines and shapes, minimalist design, glass facade reflecting sky, symmetrical composition, wide angle lens, upward angle perspective, steel and concrete structure, contemporary architectural aesthetic, blue sky with clouds background, high contrast, professional architectural photography, sharp and crisp, ArchDaily style, 8K resolution'
        }
    },
    { 
        id: 'img-26', 
        category: 'architecture', 
        title: { zh: '古典建筑细节', en: 'Classical Architecture Details' }, 
        description: { zh: '欧式古典建筑装饰', en: 'European classical architectural ornaments' }, 
        prompt: {
            zh: '古典欧洲建筑细节特写，巴洛克或新古典主义风格，精致雕刻和装饰，大理石柱子和拱门，金色时刻柔和光线，历史建筑摄影，细节丰富的立面，对称设计，文化遗产，专业建筑摄影，温暖色调，50mm镜头，博物馆级品质',
            en: 'Classical European architecture detail close-up, Baroque or Neoclassical style, intricate carvings and ornaments, marble columns and arches, golden hour soft light, historical building photography, richly detailed facade, symmetrical design, cultural heritage, professional architectural photography, warm tones, 50mm lens, museum quality'
        }
    },
    { 
        id: 'img-27', 
        category: 'architecture', 
        title: { zh: '城市街景建筑', en: 'Urban Street Architecture' }, 
        description: { zh: '都市街道建筑视角', en: 'Urban street building perspective' }, 
        prompt: {
            zh: '城市街道建筑摄影，一点透视消失点，高楼大厦排列，街道级视角，现代城市景观，繁忙都市氛围，午后光线，行人和交通，城市生活感，专业街拍，35mm镜头，纪实风格，高清细节，城市规划美学',
            en: 'Urban street architecture photography, one-point perspective vanishing point, towering buildings lined up, street level view, modern cityscape, busy urban atmosphere, afternoon light, pedestrians and traffic, city life feeling, professional street photography, 35mm lens, documentary style, HD details, urban planning aesthetic'
        }
    },
    
    // 动物/宠物摄影类
    { 
        id: 'img-28', 
        category: 'animal', 
        title: { zh: '野生动物特写', en: 'Wildlife Close-up Portrait' }, 
        description: { zh: '国家地理野生动物', en: 'National Geographic wildlife' }, 
        prompt: {
            zh: '野生动物肖像特写，雄伟的狮子或老虎，眼神犀利聚焦，自然栖息地背景虚化，金色时刻温暖光线，皮毛纹理细节清晰，专业野生动物摄影，600mm长焦镜头，浅景深，戏剧化构图，国家地理级品质，获奖野生动物摄影，8K超高清',
            en: 'Wildlife portrait close-up, majestic lion or tiger, sharp focus on piercing eyes, natural habitat background bokeh, golden hour warm lighting, fur texture details clearly visible, professional wildlife photography, 600mm telephoto lens, shallow depth of field, dramatic composition, National Geographic quality, award-winning wildlife photograph, 8K ultra HD'
        }
    },
    { 
        id: 'img-29', 
        category: 'animal', 
        title: { zh: '可爱宠物写真', en: 'Adorable Pet Portrait' }, 
        description: { zh: '治愈系萌宠照片', en: 'Healing cute pet photo' }, 
        prompt: {
            zh: '可爱宠物肖像摄影，金毛犬或橘猫，天真无邪的表情，柔和自然光线，浅景深背景虚化，温馨家居环境，治愈系氛围，专业宠物摄影，85mm镜头f/1.8，眼神聚焦，毛发质感细腻，暖色调，高清画质，适合社交媒体分享',
            en: 'Adorable pet portrait photography, golden retriever or orange tabby cat, innocent and playful expression, soft natural lighting, shallow depth of field bokeh background, cozy home environment, healing atmosphere, professional pet photography, 85mm lens f/1.8, focus on eyes, detailed fur texture, warm color tone, HD quality, perfect for social media sharing'
        }
    },
    { 
        id: 'img-30', 
        category: 'animal', 
        title: { zh: '动物行为抓拍', en: 'Animal Action Shot' }, 
        description: { zh: '动态瞬间捕捉', en: 'Dynamic moment capture' }, 
        prompt: {
            zh: '动物动作抓拍摄影，猎豹奔跑或鸟类飞翔，高速快门冻结动作，运动轨迹清晰，背景运动模糊，动感十足，专业野生动物摄影，1/2000秒快门，连拍模式，戏剧化瞬间，自然光线，野性之美，BBC纪录片级品质',
            en: 'Animal action shot photography, cheetah running or bird in flight, high shutter speed freezing motion, clear movement trajectory, motion blur background, dynamic energy, professional wildlife photography, 1/2000s shutter speed, burst mode, dramatic moment, natural lighting, wild beauty, BBC documentary quality'
        }
    },

    // 街头摄影类
    { 
        id: 'img-31', 
        category: 'street', 
        title: { zh: '街头人文纪实', en: 'Street Documentary' }, 
        description: { zh: '真实街头瞬间', en: 'Authentic street moment' }, 
        prompt: {
            zh: '街头纪实摄影，捕捉真实生活瞬间，黑白或彩色，坦率的人物表情，城市街道背景，自然光线，决定性瞬间，马格南摄影通讯社风格，35mm镜头，纪实美学，情感叙事，专业街拍，人文关怀，社会写实',
            en: 'Street documentary photography, capturing authentic life moment, black and white or color, candid human expressions, urban street background, natural lighting, decisive moment, Magnum Photos style, 35mm lens, documentary aesthetic, emotional storytelling, professional street photography, humanistic approach, social realism'
        }
    },
    { 
        id: 'img-32', 
        category: 'street', 
        title: { zh: '都市霓虹夜景', en: 'Urban Neon Night' }, 
        description: { zh: '繁华都市夜色', en: 'Bustling city nightscape' }, 
        prompt: {
            zh: '都市夜景街拍，霓虹灯招牌，雨后湿润街道倒影，繁华商业区，行人剪影，长曝光车流光轨，现代都市氛围，东京或纽约街头风格，电影感调色，高ISO颗粒质感，35mm f/1.4，夜间摄影，赛博朋克氛围',
            en: 'Urban night street photography, neon signs glowing, wet street reflections after rain, bustling commercial district, pedestrian silhouettes, long exposure light trails from traffic, modern city atmosphere, Tokyo or New York street style, cinematic color grading, high ISO grain texture, 35mm f/1.4, night photography, cyberpunk vibe'
        }
    },
    { 
        id: 'img-33', 
        category: 'street', 
        title: { zh: '市井烟火气', en: 'Local Life Atmosphere' }, 
        description: { zh: '市场生活场景', en: 'Market life scene' }, 
        prompt: {
            zh: '市井生活摄影，传统市场或小巷，摊贩和顾客互动，生活气息浓厚，自然纪实风格，暖色调，烟火气氛围，人文关怀，50mm镜头，真实生活记录，文化纪实，社区故事，温情瞬间，专业纪实摄影',
            en: 'Local life photography, traditional market or alley, vendors and customers interaction, rich atmosphere of daily life, natural documentary style, warm color tone, lively human spirit, humanistic care, 50mm lens, authentic life recording, cultural documentary, community story, heartwarming moment, professional documentary photography'
        }
    },

    // 运动摄影类
    { 
        id: 'img-34', 
        category: 'sports', 
        title: { zh: '极限运动瞬间', en: 'Extreme Sports Moment' }, 
        description: { zh: '冲浪滑板等动作', en: 'Surfing skateboarding action' }, 
        prompt: {
            zh: '极限运动摄影，冲浪者驾驭巨浪或滑板高难度动作，高速快门冻结瞬间，动作清晰有力，背景虚化，肾上腺素爆发，专业体育摄影，广角镜头，戏剧化构图，金色时刻光线，极限运动美学，Red Bull风格，4K高清',
            en: 'Extreme sports photography, surfer riding massive wave or skateboarder performing trick, high shutter speed freezing moment, action sharp and powerful, motion blur background, adrenaline rush, professional sports photography, wide angle lens, dramatic composition, golden hour lighting, extreme sports aesthetic, Red Bull style, 4K HD'
        }
    },
    { 
        id: 'img-35', 
        category: 'sports', 
        title: { zh: '竞技体育赛场', en: 'Competitive Sports Arena' }, 
        description: { zh: '运动员比赛瞬间', en: 'Athlete competition moment' }, 
        prompt: {
            zh: '竞技体育摄影，运动员激烈比赛瞬间，篮球足球等项目，汗水飞溅特写，肌肉线条张力，专注表情，体育场馆灯光，高速连拍，决定性瞬间，专业体育记者摄影，300mm长焦，体育画报风格，动作力量感',
            en: 'Competitive sports photography, athlete in intense competition moment, basketball or soccer action, sweat droplets close-up, muscle tension and definition, focused expression, stadium lighting, high-speed burst mode, decisive moment, professional sports journalism photography, 300mm telephoto, Sports Illustrated style, powerful action'
        }
    },
    { 
        id: 'img-36', 
        category: 'sports', 
        title: { zh: '健身训练写真', en: 'Fitness Training Portrait' }, 
        description: { zh: '健身房训练场景', en: 'Gym training scene' }, 
        prompt: {
            zh: '健身训练摄影，健美运动员举重或训练，肌肉线条清晰，汗水质感，戏剧化侧光，健身房环境，力量与美感，黑白或高对比度，专业健身摄影，85mm镜头，健身杂志封面风格，激励氛围，专注神情',
            en: 'Fitness training photography, bodybuilder lifting weights or training, muscle definition clear, sweat texture, dramatic side lighting, gym environment, strength and beauty, black and white or high contrast, professional fitness photography, 85mm lens, fitness magazine cover style, motivational atmosphere, focused expression'
        }
    },

    // 纹理/抽象类
    { 
        id: 'img-37', 
        category: 'texture', 
        title: { zh: '自然纹理特写', en: 'Natural Texture Macro' }, 
        description: { zh: '木纹石纹叶脉', en: 'Wood grain stone texture leaf veins' }, 
        prompt: {
            zh: '自然纹理微距摄影，木头年轮或大理石纹理，极致细节，光影对比，抽象美感，100mm微距镜头，浅景深，纹理质感清晰，自然材质之美，极简构图，艺术摄影，高分辨率，适合背景素材',
            en: 'Natural texture macro photography, wood grain rings or marble pattern, extreme detail, light and shadow contrast, abstract beauty, 100mm macro lens, shallow depth of field, texture clearly visible, natural material beauty, minimalist composition, fine art photography, high resolution, perfect for background material'
        }
    },
    { 
        id: 'img-38', 
        category: 'texture', 
        title: { zh: '抽象色彩渐变', en: 'Abstract Color Gradient' }, 
        description: { zh: '流动渐变背景', en: 'Flowing gradient background' }, 
        prompt: {
            zh: '抽象渐变艺术，流动的色彩过渡，梦幻光影效果，柔和模糊，多彩渐变，现代抽象美学，数字艺术，适合设计背景，Instagram风格，极简主义，色彩心理学，治愈系配色，4K分辨率',
            en: 'Abstract gradient art, flowing color transition, dreamy light effect, soft blur, multicolor gradient, modern abstract aesthetic, digital art, perfect for design background, Instagram style, minimalism, color psychology, healing color scheme, 4K resolution'
        }
    },
    { 
        id: 'img-39', 
        category: 'texture', 
        title: { zh: '几何图案艺术', en: 'Geometric Pattern Art' }, 
        description: { zh: '重复几何美学', en: 'Repetitive geometric aesthetic' }, 
        prompt: {
            zh: '几何图案艺术摄影，重复的几何形状，对称或不对称构图，建筑元素或人造结构，俯视或仰视视角，极简主义美学，现代设计感，高对比度，清晰线条，抽象几何艺术，专业摄影，适合现代装饰',
            en: 'Geometric pattern art photography, repetitive geometric shapes, symmetrical or asymmetrical composition, architectural elements or man-made structures, overhead or upward perspective, minimalist aesthetic, modern design sense, high contrast, clean lines, abstract geometric art, professional photography, perfect for modern decoration'
        }
    },
    { 
        id: 'img-40', 
        category: 'texture', 
        title: { zh: '水墨渲染效果', en: 'Ink Wash Effect' }, 
        description: { zh: '中国风水墨晕染', en: 'Chinese ink wash rendering' }, 
        prompt: {
            zh: '水墨艺术效果，黑色墨水在水中晕染，流动的抽象形态，中国传统美学，极简禅意，黑白灰色调，飘逸灵动，抽象表现，艺术摄影，高速快门捕捉，流体力学美感，东方美学，适合艺术装饰',
            en: 'Ink wash art effect, black ink dispersing in water, flowing abstract form, traditional Chinese aesthetic, minimalist Zen spirit, black and white gray tones, elegant and flowing, abstract expression, fine art photography, high shutter speed capture, fluid dynamics beauty, oriental aesthetic, perfect for artistic decoration'
        }
    }
];

// 文生视频模板库 - 完整提示词案例
const VIDEO_TEMPLATES = [
    // 电影叙事类
    { 
        id: 'vid-1', 
        category: 'cinematic', 
        title: { zh: '电影感开场镜头', en: 'Cinematic Opening Shot' }, 
        description: { zh: '缓慢推进配合戏剧化光影', en: 'Slow push with dramatic lighting' }, 
        prompt: {
            zh: '电影开场镜头：孤独的古堡矗立在迷雾山顶，缓慢的轨道车推进镜头向主体移动，戏剧化电影灯光配强烈对比，大气中的雾气或薄雾，24帧胶片颗粒质感，专业暖色调调色，建立场景氛围的全景镜头，史诗般宏大的感觉，RED摄影机拍摄，变形宽银幕镜头配水平镜头光晕，浅景深，虚化背景，电影开场序列',
            en: 'Cinematic opening shot: lonely castle standing on misty mountain peak, slow dolly push in movement towards subject, dramatic cinematic lighting with strong contrast, atmospheric fog or mist, film grain texture at 24fps, professional color grading with warm tones, establishing shot setting the scene mood, epic and grand feeling, shot on RED camera, anamorphic lens with horizontal lens flares, shallow depth of field, bokeh background, movie intro sequence'
        }
    },
    { 
        id: 'vid-2', 
        category: 'cinematic', 
        title: { zh: '希区柯克眩晕镜头', en: 'Hitchcock Vertigo Shot' }, 
        description: { zh: '经典dolly zoom眩晕效果', en: 'Classic dolly zoom effect' }, 
        prompt: {
            zh: '希区柯克眩晕效果：惊恐女性站在悬崖边缘，dolly zoom技术结合前推轨道车运动和镜头变焦缩小，制造迷失方向和超现实感觉，背景似乎拉伸而主体保持相同大小，戏剧性揭示时刻，悬疑和惊悚氛围，电影级摄影机运镜，专业电影制作技术，希区柯克电影中著名的眩晕镜头，心理冲击效果，24帧电影感',
            en: 'Hitchcock vertigo effect: terrified woman standing on cliff edge, dolly zoom technique combining forward dolly movement with zoom out, creating disorienting and surreal feeling, background appears to stretch while subject stays same size, dramatic reveal moment, suspenseful and thriller mood, cinematic camera work, professional filmmaking technique, vertigo shot made famous in Alfred Hitchcock films, psychological impact, 24fps film look'
        }
    },
    { 
        id: 'vid-3', 
        category: 'cinematic', 
        title: { zh: '一镜到底长镜头', en: 'One Take Long Shot' }, 
        description: { zh: '连续跟随无剪辑', en: 'Continuous follow without cuts' }, 
        prompt: {
            zh: '一镜到底长镜头：跟随舞者穿过繁忙的后台到舞台，连续单镜头无剪辑，斯坦尼康跟随主体穿过环境，流畅的摄影机运动，复杂编排，展示穿过多个空间的过程，单一不间断镜头的电影叙事，技术大师级水平，让人想起《鸟人》或《1917》电影风格，沉浸式观看体验，3-5分钟时长，专业摄影',
            en: 'One take long shot: following dancer through busy backstage to stage, continuous single shot without cuts, steadicam following subject through environment, smooth and fluid camera movement, complex choreography, showing passage through multiple spaces, cinematic storytelling in single unbroken shot, technical mastery, reminiscent of Birdman or 1917 film style, immersive viewing experience, 3-5 minute duration, professional cinematography'
        }
    },
    { 
        id: 'vid-4', 
        category: 'cinematic', 
        title: { zh: '甩镜快速转场', en: 'Whip Pan Transition' }, 
        description: { zh: '动感快速横摇', en: 'Dynamic fast panning' }, 
        prompt: {
            zh: '甩镜快速转场：从城市街道甩向空旷沙漠，极快的水平摄影机横摇制造运动模糊，动感充满能量的运动，用作场景之间的创意转场，快速摇镜技术，摄影机从一个主体快速甩向另一个，动感能量，现代电影剪辑风格，音乐视频美学，快节奏动作，制造气势和兴奋感，60帧或120帧流畅运动',
            en: 'Whip pan transition: from city street to empty desert, extremely fast horizontal camera pan creating motion blur, dynamic and energetic movement, used as creative transition between scenes, swish pan technique, camera whipping from one subject to another, kinetic energy, modern film editing style, music video aesthetic, fast-paced action, creating momentum and excitement, 60fps or 120fps for smooth motion'
        }
    },
    { 
        id: 'vid-5', 
        category: 'cinematic', 
        title: { zh: '摇臂升格揭示', en: 'Crane Up Reveal' }, 
        description: { zh: '摇臂上升展现全景', en: 'Crane rising to reveal panorama' }, 
        prompt: {
            zh: '摇臂上升揭示镜头：从街头情侣拥吻升起展现整座巴黎城，摄影机安装在摇臂上垂直上升，戏剧性揭示广阔的景观或城市景观，从近景细节开始并拉回展示宏大尺度，史诗级建立镜头，扫摄机运动，专业电影制作技术，随着摄影机上升揭示隐藏元素，电影级视野，鼓舞人心和令人敬畏的氛围，4K分辨率',
            en: 'Crane up reveal shot: from street couple kissing rising to reveal entire Paris cityscape, camera mounted on jib arm lifting vertically, dramatic reveal of expansive landscape or cityscape, starting from close detail and pulling back to show grand scale, epic establishing shot, sweeping camera movement, professional film production technique, revealing hidden elements as camera rises, cinematic scope, inspiring and awe-inspiring mood, 4K resolution'
        }
    },
    { 
        id: 'vid-6', 
        category: 'cinematic', 
        title: { zh: '手持纪实风格', en: 'Handheld Documentary' }, 
        description: { zh: '真实纪录片感觉', en: 'Authentic documentary feel' }, 
        prompt: {
            zh: '手持纪录片风格：战地记者在混乱市场中采访，手持摄影机纪录片风格，自然抖动运动暗示真实性和真实感，在真实环境中跟随主体，纪实美学，亲密和近距离视角，真实感觉，未经修饰的原始素材，记者或战地摄影师风格，即时性和紧迫感，自然光线，观察性摄影，捕捉坦率时刻，写实主义',
            en: 'Handheld documentary style: war journalist interviewing in chaotic market, handheld camera documentary style, natural shaky movement suggesting reality and authenticity, following subject in real environment, cinema verité aesthetic, intimate and close perspective, realistic feel, unpolished and raw footage, journalist or war photographer style, immediacy and urgency, natural lighting, observational cinematography, capturing candid moments, gritty realism'
        }
    },
    
    // 航拍运镜类
    { 
        id: 'vid-7', 
        category: 'aerial', 
        title: { zh: '航拍环绕镜头', en: 'Aerial Orbit Shot' }, 
        description: { zh: '无人机环绕拍摄主体', en: 'Drone orbiting around subject' }, 
        prompt: {
            zh: '航拍环绕镜头：无人机围绕山顶寺庙盘旋，平滑的圆形摄影机运动，大疆无人机配3轴云台稳定，360度旋转展示所有角度，保持一致的高度和距离，金色时刻灯光制造温暖光芒，史诗级景观在背景中，专业无人机摄影，平滑稳定的素材，鸟瞰视角过渡到侧面角度，电影级航拍视频，4K 60帧',
            en: 'Aerial orbit shot: drone circling around mountain top temple, smooth circular camera movement, DJI drone with 3-axis gimbal stabilization, 360-degree rotation revealing all angles, maintaining consistent altitude and distance, golden hour lighting creating warm glow, epic landscape in background, professional drone cinematography, smooth and stable footage, bird\'s eye perspective transitioning to side angle, cinematic aerial videography, 4K 60fps'
        }
    },
    { 
        id: 'vid-8', 
        category: 'aerial', 
        title: { zh: 'FPV穿越机镜头', en: 'FPV Racing Drone' }, 
        description: { zh: '第一人称高速穿越', en: 'First-person high-speed flight' }, 
        prompt: {
            zh: 'FPV穿越机镜头：第一人称视角高速穿越废弃工厂，竞速无人机素材，第一人称视角高速飞过障碍物，动感激进的摄影机运动，穿过狭窄缝隙和绕过物体飞行，沉浸式POV视角，肾上腺素飙升的动作，快速方向变化，特技机动，电影级FPV摄影，GoPro安装在竞速无人机上，速度带来的运动模糊，极限运动美学，惊险刺激的氛围',
            en: 'FPV racing drone footage: first-person view flying through abandoned factory at high speed, first-person view flying through obstacles at high speed, dynamic and aggressive camera movements, flying through narrow gaps and around objects, immersive POV perspective, adrenaline-pumping action, rapid directional changes, acrobatic maneuvers, cinematic FPV cinematography, GoPro mounted on racing drone, motion blur from speed, extreme sports aesthetic, thrilling and intense mood'
        }
    },
    { 
        id: 'vid-9', 
        category: 'aerial', 
        title: { zh: '螺旋上升航拍', en: 'Spiral Ascent Drone' }, 
        description: { zh: '螺旋上升揭示全景', en: 'Spiral rise revealing panorama' }, 
        prompt: {
            zh: '螺旋上升航拍：从海边灯塔螺旋上升至海岸线全景，无人机以螺旋模式向上飞行同时旋转摄影机，从地面细节开始上升展示广阔景色，结合垂直运动和旋转，戏剧性揭示景观规模，流畅的云台运作，专业航拍摄影，扫掠向上运动，令人惊叹的景色出现，电影级建立镜头，创造宏大和规模感',
            en: 'Spiral ascent aerial: from seaside lighthouse spiraling up to coastline panorama, drone flying upward in spiral pattern while rotating camera, starting from ground level detail and rising to reveal expansive vista, combining vertical movement with rotation, dramatic reveal of landscape scale, smooth gimbal work, professional aerial cinematography, sweeping upward motion, breathtaking view emerging, cinematic establishing shot, creating sense of grandeur and scale'
        }
    },
    { 
        id: 'vid-10', 
        category: 'aerial', 
        title: { zh: '鸟瞰俯冲镜头', en: 'Bird\'s Eye Dive' }, 
        description: { zh: '从高空向下俯冲', en: 'Diving down from altitude' }, 
        prompt: {
            zh: '鸟瞰俯冲镜头：从云端俯冲向城市广场人群，摄影机直接位于正上方向下看，从高空快速下降朝向主体或地面，引起眩晕的向下运动，俯视视角展示图案和纹理，加速俯冲制造兴奋感，无人机以可控方式下降，戏剧性接近镜头，航拍摄影技术，结束于靠近主体',
            en: 'Bird\'s eye dive shot: from clouds diving towards city square crowd, camera positioned directly overhead looking down, rapid descent from high altitude towards subject or ground, vertigo-inducing downward movement, top-down perspective revealing patterns and textures, accelerating dive creating excitement, drone descending in controlled manner, dramatic approach shot, aerial cinematography technique, ending in close proximity to subject'
        }
    },
    
    // 产品展示类  
    { 
        id: 'vid-11', 
        category: 'product', 
        title: { zh: '产品360度旋转展示', en: 'Product 360° Showcase' }, 
        description: { zh: '电动转盘产品展示', en: 'Turntable product display' }, 
        prompt: {
            zh: '产品360度旋转展示：豪华手表放置在电动转盘上，物品在电动转盘上平滑旋转一整圈，多角度工作室灯光，干净的白色或渐变背景，专业产品视频摄影，展示所有侧面和细节，均匀的旋转速度，商业广告级品质，4K分辨率，完美适用于电商或市场营销',
            en: '360-degree product rotation video: luxury watch placed on motorized turntable, item placed on motorized turntable, rotating smoothly in complete circle, studio lighting from multiple angles, clean white or gradient background, professional product videography, showcasing all sides and details, even rotation speed, commercial advertisement quality, 4K resolution, perfect for e-commerce or marketing'
        }
    },
    { 
        id: 'vid-12', 
        category: 'product', 
        title: { zh: '滑轨推进特写', en: 'Slider Push In' }, 
        description: { zh: '滑轨缓慢推进产品', en: 'Slow slider approaching product' }, 
        prompt: {
            zh: '滑轨推进特写：镜头向高档香水瓶缓慢推进，平滑的滑轨镜头向产品推进，在电动滑轨上缓慢可控的前进运动，随着摄影机接近揭示产品细节，工作室灯光在产品表面制造高光，浅景深配背景逐渐失焦，专业商业视频摄影，优雅的产品揭示，奢侈品牌美学',
            en: 'Slider push in close-up: slowly approaching luxury perfume bottle, smooth slider shot pushing in towards product, slow and controlled forward movement on motorized slider track, revealing product details as camera approaches, studio lighting creating highlights on product surface, shallow depth of field with background gradually going out of focus, professional commercial videography, elegant product reveal, luxury brand aesthetic'
        }
    },
    { 
        id: 'vid-13', 
        category: 'product', 
        title: { zh: '微距细节展示', en: 'Macro Detail Shot' }, 
        description: { zh: '产品细节特写镜头', en: 'Product detail close-up' }, 
        prompt: {
            zh: '微距细节展示：瑞士腕表机芯精密齿轮特写，产品细节的微距特写视频，极限特写展示纹理和材质，缓慢横移跨过表面揭示工艺，浅景深强调特定功能，专业微距镜头，工作室灯光突出细节，商业产品视频摄影，展示品质和精密度，奢侈品呈现',
            en: 'Macro detail shot: Swiss watch movement precision gears close-up, macro close-up video of product details, extreme close-up showing textures and materials, slow panning across surface revealing craftsmanship, shallow depth of field emphasizing specific features, professional macro lens, studio lighting highlighting details, commercial product videography, showcasing quality and precision, luxury product presentation'
        }
    },
    
    // 动态效果类
    { 
        id: 'vid-14', 
        category: 'motion', 
        title: { zh: '高帧率慢动作', en: 'High FPS Slow Motion' }, 
        description: { zh: '120fps超级慢动作', en: '120fps super slow-mo' }, 
        prompt: {
            zh: '高帧率慢动作：水滴落入水面的瞬间，以高帧率120帧或240帧捕捉的慢动作视频，平滑流畅的运动在时间中被拉伸，捕捉肉眼看不见的细节，对动作的戏剧性强调，电影级慢动作摄影，专业高速摄影机，时间拉伸序列，用于有冲击力的时刻，体育或动作场景',
            en: 'High FPS slow motion: water droplet falling into water surface moment, slow motion video captured at high frame rate 120fps or 240fps, smooth and fluid movement stretched in time, capturing details invisible to naked eye, dramatic emphasis on action, cinematic slow-motion cinematography, professional high-speed camera, time-stretched sequence, used for impactful moments, sports or action scenes'
        }
    },
    { 
        id: 'vid-15', 
        category: 'motion', 
        title: { zh: '城市延时摄影', en: 'Urban Time-lapse' }, 
        description: { zh: '从白天到夜晚的延时', en: 'Day to night time-lapse' }, 
        prompt: {
            zh: '城市延时摄影：上海外滩从白天到夜晚，都市城市景观的延时摄影，将数小时压缩成数秒，云层快速穿过天空，交通流动像光的河流，太阳落山城市灯光亮起，从白天到夜晚的过渡，三脚架上固定摄影机，数千帧浓缩，展示时间流逝，动感和催眠效果',
            en: 'Urban time-lapse: Shanghai Bund from day to night, time-lapse photography of urban cityscape, compressing hours into seconds, clouds moving rapidly across sky, traffic flowing like rivers of light, sun setting and city lights turning on, transition from day to night, locked-off camera on tripod, thousands of frames condensed, showing passage of time, dynamic and hypnotic effect'
        }
    },
    { 
        id: 'vid-16', 
        category: 'motion', 
        title: { zh: '速度运动模糊', en: 'Speed Motion Blur' }, 
        description: { zh: '高速运动拖影效果', en: 'High-speed motion trail' }, 
        prompt: {
            zh: '速度运动模糊：追拍赛道上疾驰的跑车，快速运动视频配刻意的运动模糊，摄影机横移跟随快速移动的主体，运动模糊效果制造速度感和能量感，动感和动能感觉，动作体育摄影，传达速度和动量，充满活力的剪辑，快节奏运动，肾上腺素和兴奋感',
            en: 'Speed motion blur: following racing sports car on track, fast motion video with intentional motion blur, camera panning to follow fast-moving subject, motion blur effect creating sense of speed and energy, dynamic and kinetic feeling, action sports cinematography, conveying velocity and momentum, energetic editing, fast-paced movement, adrenaline and excitement'
        }
    },
    
    // 创意运镜类
    { 
        id: 'vid-17', 
        category: 'creative', 
        title: { zh: '荷兰角倾斜镜头', en: 'Dutch Angle Tilt' }, 
        description: { zh: '创意倾斜构图', en: 'Creative canted composition' }, 
        prompt: {
            zh: '荷兰角倾斜镜头：嫌疑人在审讯室内的不安时刻，倾斜摄影机的荷兰角镜头，地平线呈对角线角度制造动感和不安感觉，非常规取景技术，增加紧张或迷失方向感，创意摄影选择，用于惊悚片或动作片，打破传统规则的艺术构图，视觉上引人注目和令人难忘',
            en: 'Dutch angle tilt shot: suspect in interrogation room uneasy moment, Dutch angle shot with tilted camera, horizon line at diagonal angle creating dynamic and uneasy feeling, unconventional framing technique, adding tension or disorientation, creative cinematography choice, used in thriller or action films, artistic composition breaking traditional rules, visually striking and memorable'
        }
    },
    { 
        id: 'vid-18', 
        category: 'creative', 
        title: { zh: '平行跟随镜头', en: 'Parallel Tracking Shot' }, 
        description: { zh: '侧面平行跟拍', en: 'Side-by-side tracking' }, 
        prompt: {
            zh: '平行跟随镜头：车窗外跟拍奔跑的运动员，摄影机以与主体相同速度侧向移动，保持一致的距离和取景，主体在画面中保持相同位置而背景移动，专业跟踪技术，需要轨道车或车辆，电影级跟随镜头，平滑稳定的运动，叙事摄影',
            en: 'Parallel tracking shot: following running athlete from car window, camera moving sideways at same speed as subject, maintaining consistent distance and framing, subject stays in same position in frame while background moves, professional tracking technique, requires dolly or vehicle, cinematic following shot, smooth and steady movement, storytelling cinematography'
        }
    },
    { 
        id: 'vid-19', 
        category: 'creative', 
        title: { zh: '创意环形运镜', en: 'Circular Dolly Move' }, 
        description: { zh: '围绕主体旋转', en: 'Rotating around subject' }, 
        prompt: {
            zh: '创意环形运镜：360度环绕站立的英雄角色，围绕主体旋转的圆形轨道车镜头，摄影机以完美圆圈移动同时保持主体居中，从所有角度展示主体，戏剧性动感的摄影机运动，需要圆形轨道或稳定器操作员，电影技术制造沉浸感，英雄镜头展示，360度揭示',
            en: 'Circular dolly move: 360-degree circling standing hero character, circular dolly shot rotating around subject, camera moving in perfect circle while keeping subject centered, revealing subject from all angles, dramatic and dynamic camera movement, requires circular dolly track or gimbal operator, cinematic technique creating immersive feeling, hero shot showcase, 360-degree reveal'
        }
    },
    { 
        id: 'vid-20', 
        category: 'creative', 
        title: { zh: '多轴组合运镜', en: 'Multi-Axis Complex Move' }, 
        description: { zh: '复杂组合镜头运动', en: 'Complex combined movement' }, 
        prompt: {
            zh: '多轴组合运镜：穿过大厅向楼梯上升同时横摇的复杂镜头，复杂的摄影机运动同时结合多种技术，摄影机前推同时上升并侧向横摇，多轴运动制造动感引人入胜的镜头，需要熟练的摄影机操作员和先进设备，电影技艺大师级，展示技术精通，精心编排的运动，专业电影制作品质',
            en: 'Multi-axis complex move: through hall towards stairs rising while panning complex shot, complex camera movement combining multiple techniques simultaneously, camera pushing forward while rising up and panning sideways, multi-axis motion creating dynamic and engaging shot, requires skilled camera operator and advanced equipment, cinematic virtuosity, showcasing technical mastery, elaborate choreographed move, professional film production quality'
        }
    },

    // 商业广告类
    { 
        id: 'vid-21', 
        category: 'commercial', 
        title: { zh: '产品特写旋转', en: 'Product Close-up Rotation' }, 
        description: { zh: '商业产品展示镜头', en: 'Commercial product showcase' }, 
        prompt: {
            zh: '产品商业广告：豪华香水瓶360度旋转特写，电动转盘平滑旋转展示产品，工作室完美布光突出产品细节，纯白或渐变背景，产品居中构图，微距细节展现，玻璃质感和反光，奢华品牌广告风格，4K高清，电商级产品视频，30秒广告片',
            en: 'Product commercial: luxury perfume bottle 360-degree close-up rotation, smooth turntable showcasing product, studio perfect lighting highlighting details, pure white or gradient background, product centered composition, macro details visible, glass texture and reflections, luxury brand advertising style, 4K HD, e-commerce quality product video, 30-second commercial'
        }
    },
    { 
        id: 'vid-22', 
        category: 'commercial', 
        title: { zh: '生活方式广告', en: 'Lifestyle Commercial' }, 
        description: { zh: '品牌生活场景', en: 'Brand lifestyle scene' }, 
        prompt: {
            zh: '生活方式广告片：时尚年轻人享受咖啡的早晨，自然光线温暖氛围，手持摄影机跟随主角，真实生活场景，品牌产品巧妙植入，情感化叙事，电影级调色，慢动作细节镜头，背景音乐配合节奏，Instagram广告美学，现代都市生活感，15-30秒短片',
            en: 'Lifestyle commercial: fashionable young person enjoying coffee morning, natural lighting warm atmosphere, handheld camera following subject, authentic life scene, brand product subtly placed, emotional storytelling, cinematic color grading, slow motion detail shots, background music matching rhythm, Instagram ad aesthetic, modern urban lifestyle feel, 15-30 second clip'
        }
    },
    { 
        id: 'vid-23', 
        category: 'commercial', 
        title: { zh: '快闪剪辑广告', en: 'Fast-Cut Commercial' }, 
        description: { zh: '快节奏动感剪辑', en: 'Fast-paced dynamic editing' }, 
        prompt: {
            zh: '快闪广告片：快速剪辑配动感音乐，多场景快速切换，产品使用场景碎片化展示，年轻活力风格，鲜艳色彩，运动镜头，节奏感强烈，适合社交媒体传播，TikTok风格剪辑，10-15秒超短片，吸引眼球，品牌LOGO闪现',
            en: 'Fast-cut commercial: rapid editing with energetic music, multiple scene quick transitions, fragmented product usage scenarios, young and vibrant style, vivid colors, movement shots, strong rhythm, suitable for social media, TikTok style editing, 10-15 second ultra-short, eye-catching, brand logo flashing'
        }
    },

    // 音乐MV类
    { 
        id: 'vid-24', 
        category: 'music', 
        title: { zh: '性能表演MV', en: 'Performance Music Video' }, 
        description: { zh: '乐队现场表演', en: 'Band live performance' }, 
        prompt: {
            zh: '音乐表演MV：乐队现场演奏，多机位切换，主唱特写和乐器演奏细节，舞台灯光效果，烟雾氛围，节奏剪辑配合音乐，观众互动镜头，电影感调色，摇滚或流行音乐美学，高能量画面，专业音乐录影带，4分钟完整MV',
            en: 'Performance music video: band live playing, multi-camera switching, lead singer close-ups and instrument details, stage lighting effects, smoke atmosphere, rhythm editing matching music, audience interaction shots, cinematic color grading, rock or pop music aesthetic, high energy visuals, professional music video, 4-minute full MV'
        }
    },
    { 
        id: 'vid-25', 
        category: 'music', 
        title: { zh: '叙事故事MV', en: 'Narrative Story MV' }, 
        description: { zh: '电影化剧情MV', en: 'Cinematic story MV' }, 
        prompt: {
            zh: '叙事音乐录影带：讲述爱情或人生故事，电影级摄影和灯光，演员表演配合歌词，情感化镜头语言，场景设计精美，色彩情绪化处理，慢动作和快动作结合，歌手融入剧情，微电影质感，专业MV导演作品，5分钟短片',
            en: 'Narrative music video: telling love or life story, cinematic cinematography and lighting, actor performance matching lyrics, emotional camera language, beautiful scene design, emotional color treatment, slow motion and fast motion combination, singer integrated into plot, micro-film quality, professional MV director work, 5-minute short film'
        }
    },
    { 
        id: 'vid-26', 
        category: 'music', 
        title: { zh: '概念艺术MV', en: 'Concept Art MV' }, 
        description: { zh: '超现实视觉艺术', en: 'Surreal visual art' }, 
        prompt: {
            zh: '概念艺术音乐录影带：超现实视觉效果，抽象艺术表现，创意特效和后期，强烈视觉冲击，实验性镜头语言，色彩夸张处理，象征性画面，先锋艺术美学，CGI特效结合实拍，独特创意表达，艺术电影节风格，前卫音乐配合',
            en: 'Concept art music video: surreal visual effects, abstract artistic expression, creative VFX and post-production, strong visual impact, experimental camera language, exaggerated color treatment, symbolic imagery, avant-garde art aesthetic, CGI effects combined with live action, unique creative expression, art film festival style, avant-garde music matching'
        }
    },

    // 纪录片类
    { 
        id: 'vid-27', 
        category: 'documentary', 
        title: { zh: '人物访谈纪录', en: 'Interview Documentary' }, 
        description: { zh: '深度人物专访', en: 'In-depth character interview' }, 
        prompt: {
            zh: '人物纪录片：受访者正面中景访谈，柔和三点布光，中性背景或浅景深环境，眼神真诚直视镜头，B-roll插入相关场景，字幕呈现关键信息，真实情感表达，专业纪录片摄影，稳定机位，自然对话，人文关怀视角，10-20分钟短片',
            en: 'Character documentary: interviewee frontal medium shot interview, soft three-point lighting, neutral background or shallow depth environment, sincere eye contact with camera, B-roll footage of relevant scenes, subtitles presenting key information, authentic emotional expression, professional documentary cinematography, stable camera position, natural dialogue, humanistic perspective, 10-20 minute short'
        }
    },
    { 
        id: 'vid-28', 
        category: 'documentary', 
        title: { zh: '自然探索纪录', en: 'Nature Exploration Documentary' }, 
        description: { zh: 'BBC自然纪录片', en: 'BBC nature documentary' }, 
        prompt: {
            zh: '自然纪录片：野生动物自然行为，长焦镜头远距离拍摄，金色时刻自然光线，动物栖息地环境全景，微距昆虫细节，延时摄影展现季节变化，旁白解说配合画面，BBC地球脉动风格，4K超高清，自然之美，科教纪录片',
            en: 'Nature documentary: wildlife natural behavior, telephoto lens distant shooting, golden hour natural lighting, animal habitat environment panorama, macro insect details, time-lapse showing seasonal changes, narration matching visuals, BBC Planet Earth style, 4K ultra HD, beauty of nature, educational documentary'
        }
    },
    { 
        id: 'vid-29', 
        category: 'documentary', 
        title: { zh: '城市风貌纪录', en: 'Urban Portrait Documentary' }, 
        description: { zh: '城市文化记录', en: 'Urban culture recording' }, 
        prompt: {
            zh: '城市纪录片：航拍展现城市全貌，街头人文瞬间，建筑地标延时摄影，市民生活碎片，多元文化呈现，日夜对比镜头，城市声音采集，纪实美学，社会观察视角，文化深度挖掘，专业纪录片制作，15-30分钟中片',
            en: 'Urban documentary: aerial shots showing city overview, street humanity moments, architectural landmark time-lapse, citizen life fragments, multicultural presentation, day and night contrast shots, urban sound recording, documentary aesthetic, social observation perspective, cultural depth exploration, professional documentary production, 15-30 minute medium film'
        }
    },

    // 教程视频类
    { 
        id: 'vid-30', 
        category: 'tutorial', 
        title: { zh: '操作演示教程', en: 'Operation Demo Tutorial' }, 
        description: { zh: '软件操作演示', en: 'Software operation demo' }, 
        prompt: {
            zh: '教程演示视频：电脑屏幕录制，鼠标操作清晰可见，步骤标注和高光提示，画中画讲师出镜，语音讲解同步，关键操作慢动作展示，简洁界面，教育性强，B站教程风格，适合在线学习，5-15分钟课程',
            en: 'Tutorial demo video: computer screen recording, mouse operation clearly visible, step annotations and highlight prompts, picture-in-picture instructor appearance, voice explanation synchronized, key operation slow motion display, clean interface, highly educational, Bilibili tutorial style, suitable for online learning, 5-15 minute lesson'
        }
    },
    { 
        id: 'vid-31', 
        category: 'tutorial', 
        title: { zh: '手工制作教程', en: 'Craft Making Tutorial' }, 
        description: { zh: '手工DIY过程', en: 'Handcraft DIY process' }, 
        prompt: {
            zh: '手工教程视频：俯拍手部操作特写，步骤清晰分解，材料工具展示，制作过程完整记录，关键步骤字幕提示，温馨背景音乐，自然光线或柔光灯，成品展示，治愈系美学，适合YouTube或小红书，10-20分钟完整教程',
            en: 'Craft tutorial video: overhead shot of hand operation close-up, steps clearly broken down, materials and tools display, complete production process recording, key step subtitle prompts, warm background music, natural light or soft lighting, finished product showcase, healing aesthetic, suitable for YouTube or Xiaohongshu, 10-20 minute complete tutorial'
        }
    },
    { 
        id: 'vid-32', 
        category: 'tutorial', 
        title: { zh: '美食烹饪教程', en: 'Cooking Recipe Tutorial' }, 
        description: { zh: '美食制作过程', en: 'Food making process' }, 
        prompt: {
            zh: '美食教程视频：厨房场景拍摄，食材准备特写，烹饪过程详细展示，蒸汽和火焰动态镜头，调味品添加慢动作，成品精致摆盘，俯拍和侧拍结合，温暖色调，美食博主风格，配方字幕展示，5-10分钟快手菜谱',
            en: 'Cooking tutorial video: kitchen scene shooting, ingredient preparation close-up, cooking process detailed display, steam and flame dynamic shots, seasoning adding slow motion, finished product exquisite plating, overhead and side shot combination, warm color tone, food blogger style, recipe subtitle display, 5-10 minute quick recipe'
        }
    },

    // 社交媒体短视频类
    { 
        id: 'vid-33', 
        category: 'social', 
        title: { zh: 'Vlog日常记录', en: 'Vlog Daily Recording' }, 
        description: { zh: '生活Vlog片段', en: 'Life vlog snippet' }, 
        prompt: {
            zh: 'Vlog日常视频：第一人称视角，手持稳定器跟拍，真实生活场景，自然对话和旁白，剪辑节奏轻快，配合流行音乐，转场创意自然，个人风格标签，Instagram或YouTube Vlog美学，1-3分钟短片，生活分享',
            en: 'Vlog daily video: first-person perspective, handheld gimbal following, authentic life scenes, natural dialogue and narration, editing rhythm upbeat, matching popular music, creative natural transitions, personal style tag, Instagram or YouTube vlog aesthetic, 1-3 minute short, life sharing'
        }
    },
    { 
        id: 'vid-34', 
        category: 'social', 
        title: { zh: '抖音创意短片', en: 'TikTok Creative Short' }, 
        description: { zh: '15秒创意视频', en: '15-second creative video' }, 
        prompt: {
            zh: '抖音短视频：竖屏9:16比例，快速吸引眼球开头，创意转场或特效，配合热门BGM，节奏点卡准，文字动画叠加，滤镜调色吸睛，前3秒黄金法则，话题标签优化，病毒式传播潜力，15-60秒完美时长',
            en: 'TikTok short video: vertical 9:16 ratio, fast eye-catching opening, creative transition or effects, matching trending BGM, rhythm points precise, text animation overlay, filter color grading eye-catching, first 3 seconds golden rule, hashtag optimization, viral potential, 15-60 seconds perfect duration'
        }
    },
    { 
        id: 'vid-35', 
        category: 'social', 
        title: { zh: 'Instagram Story', en: 'Instagram Story' }, 
        description: { zh: '24小时动态故事', en: '24-hour story content' }, 
        prompt: {
            zh: 'Instagram Story：竖屏格式，创意贴纸和文字，互动问答或投票，多条连续故事串联，个人生活片段，产品展示或推广，滤镜美化，GIF动画点缀，音乐配合，轻松休闲风格，15秒单条最佳时长，社交互动性强',
            en: 'Instagram Story: vertical format, creative stickers and text, interactive Q&A or polls, multiple continuous stories linked, personal life snippets, product display or promotion, filter beautification, GIF animation embellishment, music matching, relaxed casual style, 15-second single optimal duration, strong social interaction'
        }
    },
    { 
        id: 'vid-36', 
        category: 'social', 
        title: { zh: '快手生活记录', en: 'Kuaishou Life Recording' }, 
        description: { zh: '真实接地气内容', en: 'Authentic down-to-earth content' }, 
        prompt: {
            zh: '快手短视频：接地气真实风格，方言或普通话讲述，生活技巧或趣事分享，正方形或竖屏，直接开门见山，情感真挚，老铁文化，互动性强，家常生活场景，手机拍摄质感，快速剪辑，30-60秒社区内容',
            en: 'Kuaishou short video: down-to-earth authentic style, dialect or Mandarin narration, life tips or anecdotes sharing, square or vertical screen, direct and straightforward, sincere emotion, Laotie culture, strong interaction, homely life scenes, mobile phone shooting texture, fast editing, 30-60 second community content'
        }
    }
];

// ==================== 应用状态 ====================

const STATE = {
    currentMode: 'image',
    currentLanguage: 'zh',
    currentTheme: 'light',
    subjectText: '',
    selectedTags: {
        photographyStyles: [],
        artStyles: [],
        cameraAngles: [],
        lighting: [],
        quality: [],
        colorMood: [],
        cameraMovement: [],
        videoStyles: [],
        motionEffects: []
    },
    history: [],
    favorites: []
};

// ==================== 工具函数 ====================

// 显示通知
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// 更新界面语言
function updateLanguage() {
    const elements = document.querySelectorAll('[data-zh][data-en]');
    elements.forEach(el => {
        const text = STATE.currentLanguage === 'zh' ? el.dataset.zh : el.dataset.en;
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = text;
        } else {
            el.textContent = text;
        }
    });
    
    // 更新 promptDisplay 的 placeholder
    const promptDisplay = document.getElementById('promptDisplay');
    if (promptDisplay) {
        const placeholder = STATE.currentLanguage === 'zh' 
            ? promptDisplay.dataset.zhPlaceholder 
            : promptDisplay.dataset.enPlaceholder;
        if (placeholder) {
            promptDisplay.placeholder = placeholder;
        }
    }
}

// 生成提示词 - 只从选中的标签生成
function generatePrompt() {
    let parts = [];
    
    // 根据语言选择标签文本
    const langKey = STATE.currentLanguage === 'zh' ? 'zh' : 'en';
    
    // 根据模式添加标签
    if (STATE.currentMode === 'image') {
        // 图片模式标签
        ['photographyStyles', 'artStyles', 'cameraAngles', 'lighting', 'quality', 'colorMood'].forEach(category => {
            if (STATE.selectedTags[category] && STATE.selectedTags[category].length > 0) {
                parts.push(...STATE.selectedTags[category].map(tag => tag[langKey]));
            }
        });
    } else {
        // 视频模式标签
        ['cameraMovement', 'videoStyles', 'motionEffects'].forEach(category => {
            if (STATE.selectedTags[category] && STATE.selectedTags[category].length > 0) {
                parts.push(...STATE.selectedTags[category].map(tag => tag[langKey]));
            }
        });
    }
    
    // 基础提示词
    const separator = STATE.currentLanguage === 'zh' ? '，' : ', ';
    let prompt = parts.join(separator);
    
    return prompt;
}

// 更新提示词显示
function updatePromptDisplay() {
    const promptDisplay = document.getElementById('promptDisplay');
    const prompt = generatePrompt();
    
    // 直接设置 textarea 的值（不更新 STATE.subjectText，避免重复累积）
    promptDisplay.value = prompt || '';
    
    // 更新统计
    document.getElementById('charCount').textContent = prompt.length;
    
    let totalTags = 0;
    Object.values(STATE.selectedTags).forEach(tags => {
        totalTags += tags.length;
    });
    document.getElementById('tagCount').textContent = totalTags;
}

// ==================== 标签系统 ====================

// 渲染标签
function renderTags(containerId, category) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    DATA[category].forEach(tag => {
        const tagEl = document.createElement('div');
        tagEl.className = 'tag';
        tagEl.innerHTML = `
            <span class="tag-zh">${tag.zh}</span>
            <span class="tag-en">${tag.en}</span>
        `;
        
        // 检查是否已选中
        const isSelected = STATE.selectedTags[category].some(t => t.en === tag.en);
        if (isSelected) {
            tagEl.classList.add('selected');
        }
        
        tagEl.addEventListener('click', () => toggleTag(category, tag, tagEl));
        container.appendChild(tagEl);
    });
}

// 切换标签选中状态 - 每个类别只能选一个
function toggleTag(category, tag, element) {
    const index = STATE.selectedTags[category].findIndex(t => t.en === tag.en);
    
    if (index > -1) {
        // 如果点击的是已选中的标签，则取消选中
        STATE.selectedTags[category].splice(index, 1);
        element.classList.remove('selected');
    } else {
        // 如果点击的是未选中的标签，先清空该类别的所有选中，再选中当前标签
        STATE.selectedTags[category] = [tag];
        
        // 移除该类别所有标签的选中样式
        const container = element.parentElement;
        container.querySelectorAll('.tag').forEach(el => el.classList.remove('selected'));
        
        // 添加当前标签的选中样式
        element.classList.add('selected');
    }
    
    updatePromptDisplay();
}

// ==================== 模板系统 ====================

// 渲染模板（根据当前模式）
function renderTemplates(category = 'all') {
    const container = document.getElementById('templatesContent');
    container.innerHTML = '';
    
    // 根据当前模式选择模板库
    const templates = STATE.currentMode === 'image' ? IMAGE_TEMPLATES : VIDEO_TEMPLATES;
    
    const filteredTemplates = category === 'all' 
        ? templates 
        : templates.filter(t => t.category === category);
    
    filteredTemplates.forEach(template => {
        const card = document.createElement('div');
        card.className = 'template-card';
        
        const title = STATE.currentLanguage === 'zh' ? template.title.zh : template.title.en;
        const description = STATE.currentLanguage === 'zh' ? template.description.zh : template.description.en;
        
        card.innerHTML = `
            <div class="template-title">${title}</div>
            <div class="template-description">${description}</div>
        `;
        
        card.addEventListener('click', () => applyTemplate(template));
        container.appendChild(card);
    });
}

// 应用模板 - 直接显示完整提示词（根据语言）
function applyTemplate(template) {
    // 根据当前语言选择对应的提示词
    const prompt = typeof template.prompt === 'object' 
        ? template.prompt[STATE.currentLanguage] || template.prompt.en 
        : template.prompt;
    
    // 将完整提示词直接显示到输入框
    STATE.subjectText = prompt;
    document.getElementById('promptDisplay').value = prompt;
    
    // 更新统计
    document.getElementById('charCount').textContent = prompt.length;
    
    const message = STATE.currentLanguage === 'zh' ? '模板已加载，可直接复制使用' : 'Template loaded, ready to copy';
    showToast(message, 'success');
}

// ==================== 历史记录 ====================

// 保存到历史
function saveToHistory() {
    const prompt = document.getElementById('promptDisplay').value;
    if (!prompt) {
        showToast(STATE.currentLanguage === 'zh' ? '提示词为空' : 'Prompt is empty', 'error');
        return;
    }
    
    const historyItem = {
        prompt,
        timestamp: new Date().toISOString(),
        mode: STATE.currentMode
    };
    
    STATE.history.unshift(historyItem);
    
    // 限制历史记录数量
    if (STATE.history.length > 20) {
        STATE.history = STATE.history.slice(0, 20);
    }
    
    saveToLocalStorage();
    renderHistory();
    
    showToast(STATE.currentLanguage === 'zh' ? '已保存到历史' : 'Saved to history', 'success');
}

// 渲染历史记录
function renderHistory() {
    const container = document.getElementById('historyList');
    
    if (STATE.history.length === 0) {
        const emptyText = STATE.currentLanguage === 'zh' ? '暂无历史记录' : 'No history yet';
        container.innerHTML = `<div class="history-empty">${emptyText}</div>`;
        return;
    }
    
    container.innerHTML = '';
    
    STATE.history.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'history-item';
        
        const date = new Date(item.timestamp);
        const timeStr = `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
        
        itemEl.innerHTML = `
            <div class="history-item-text">${item.prompt.substring(0, 100)}...</div>
            <div class="history-item-time">${timeStr}</div>
        `;
        
        itemEl.addEventListener('click', () => {
            document.getElementById('promptDisplay').innerHTML = `<div class="prompt-text">${item.prompt}</div>`;
            copyToClipboard(item.prompt);
        });
        
        container.appendChild(itemEl);
    });
}

// 清空历史
function clearHistory() {
    if (STATE.history.length === 0) return;
    
    const confirmText = STATE.currentLanguage === 'zh' 
        ? '确定要清空历史记录吗？' 
        : 'Clear all history?';
    
    if (confirm(confirmText)) {
        STATE.history = [];
        saveToLocalStorage();
        renderHistory();
        showToast(STATE.currentLanguage === 'zh' ? '历史已清空' : 'History cleared', 'success');
    }
}

// ==================== 本地存储 ====================

// 保存到本地存储
function saveToLocalStorage() {
    try {
        localStorage.setItem('promptMasterState', JSON.stringify({
            history: STATE.history,
            favorites: STATE.favorites,
            theme: STATE.currentTheme,
            language: STATE.currentLanguage
        }));
    } catch (e) {
        console.error('Failed to save to localStorage:', e);
    }
}

// 从本地存储加载
function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem('promptMasterState');
        if (saved) {
            const data = JSON.parse(saved);
            STATE.history = data.history || [];
            STATE.favorites = data.favorites || [];
            STATE.currentTheme = data.theme || 'light';
            STATE.currentLanguage = data.language || 'zh';
            
            // 应用主题
            document.body.dataset.theme = STATE.currentTheme;
            
            // 应用语言
            document.getElementById('languageSelect').value = STATE.currentLanguage;
            updateLanguage();
        }
    } catch (e) {
        console.error('Failed to load from localStorage:', e);
    }
}

// ==================== 复制/分享功能 ====================

// 复制到剪贴板
function copyToClipboard(text) {
    if (!text) {
        // 从 textarea 获取当前文本
        text = document.getElementById('promptDisplay').value;
    }
    
    if (!text) {
        showToast(STATE.currentLanguage === 'zh' ? '提示词为空' : 'Prompt is empty', 'error');
        return;
    }
    
    navigator.clipboard.writeText(text).then(() => {
        showToast(STATE.currentLanguage === 'zh' ? '已复制到剪贴板' : 'Copied to clipboard', 'success');
    }).catch(err => {
        // 降级方案
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(STATE.currentLanguage === 'zh' ? '已复制到剪贴板' : 'Copied to clipboard', 'success');
    });
}

// 导出功能
function exportPrompt() {
    const prompt = document.getElementById('promptDisplay').value;
    if (!prompt) {
        showToast(STATE.currentLanguage === 'zh' ? '提示词为空' : 'Prompt is empty', 'error');
        return;
    }
    
    // 创建导出内容
    const exportData = {
        prompt: prompt,
        mode: STATE.currentMode,
        language: STATE.currentLanguage,
        timestamp: new Date().toISOString(),
        tags: STATE.selectedTags
    };
    
    const content = `提示词大师导出 / Prompt Master Export
========================================
模式 / Mode: ${STATE.currentMode === 'image' ? '文生图 / Text to Image' : '文生视频 / Text to Video'}
时间 / Time: ${new Date().toLocaleString()}

提示词 / Prompt:
${prompt}

详细配置 / Configuration:
${JSON.stringify(exportData, null, 2)}
`;
    
    // 创建下载
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompt_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast(STATE.currentLanguage === 'zh' ? '已导出到文件' : 'Exported to file', 'success');
}

// 分享功能
function sharePrompt() {
    const prompt = document.getElementById('promptDisplay').value;
    if (!prompt) {
        showToast(STATE.currentLanguage === 'zh' ? '提示词为空' : 'Prompt is empty', 'error');
        return;
    }
    
    // 生成分享链接（这里简化处理，实际可以用短链接服务）
    const shareData = btoa(encodeURIComponent(JSON.stringify({
        prompt,
        mode: STATE.currentMode
    })));
    
    const shareUrl = `${window.location.origin}${window.location.pathname}?share=${shareData}`;
    
    copyToClipboard(shareUrl);
    showToast(STATE.currentLanguage === 'zh' ? '分享链接已复制' : 'Share link copied', 'success');
}

// 从URL加载分享的提示词
function loadFromShareUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const shareData = urlParams.get('share');
    
    if (shareData) {
        try {
            const data = JSON.parse(decodeURIComponent(atob(shareData)));
            document.getElementById('promptDisplay').innerHTML = `<div class="prompt-text">${data.prompt}</div>`;
            showToast(STATE.currentLanguage === 'zh' ? '已加载分享的提示词' : 'Shared prompt loaded', 'success');
        } catch (e) {
            console.error('Failed to load shared prompt:', e);
        }
    }
}

// ==================== 事件处理 ====================

// 渲染所有标签
function renderAllTags() {
    if (STATE.currentMode === 'image') {
        renderTags('photographyStyles', 'photographyStyles');
        renderTags('artStyles', 'artStyles');
        renderTags('cameraAngles', 'cameraAngles');
        renderTags('lighting', 'lighting');
        renderTags('quality', 'quality');
        renderTags('colorMood', 'colorMood');
    } else {
        renderTags('cameraMovement', 'cameraMovement');
        renderTags('videoStyles', 'videoStyles');
        renderTags('motionEffects', 'motionEffects');
    }
}

// 键盘快捷键
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + S: 保存到历史
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            saveToHistory();
        }
        
        // Ctrl/Cmd + C: 复制（当焦点不在输入框时）
        if ((e.ctrlKey || e.metaKey) && e.key === 'c' && 
            !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
            e.preventDefault();
            copyToClipboard();
        }
        
        // Ctrl/Cmd + E: 导出
        if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
            e.preventDefault();
            exportPrompt();
        }
        
        // Ctrl/Cmd + R: 重置
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            document.getElementById('resetBtn').click();
        }
    });
}

// 初始化事件监听
function initEventListeners() {
    // 模式切换
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            STATE.currentMode = btn.dataset.mode;
            
            // 切换参数面板
            document.getElementById('imageParams').style.display = 
                STATE.currentMode === 'image' ? 'block' : 'none';
            document.getElementById('videoParams').style.display = 
                STATE.currentMode === 'video' ? 'block' : 'none';
            
            // 切换模板分类标签
            document.querySelector('.tabs-image').style.display = 
                STATE.currentMode === 'image' ? 'flex' : 'none';
            document.querySelector('.tabs-video').style.display = 
                STATE.currentMode === 'video' ? 'flex' : 'none';
            
            // 重新渲染标签和模板
            renderAllTags();
            renderTemplates('all');
            updatePromptDisplay();
        });
    });
    
    // 提示词输入框
    const promptDisplay = document.getElementById('promptDisplay');
    promptDisplay.addEventListener('input', (e) => {
        STATE.subjectText = e.target.value;
        // 更新字符统计
        document.getElementById('charCount').textContent = e.target.value.length;
    });
    
    // 清空按钮
    const clearPromptBtn = document.getElementById('clearPromptBtn');
    if (clearPromptBtn) {
        clearPromptBtn.addEventListener('click', () => {
            STATE.subjectText = '';
            document.getElementById('promptDisplay').value = '';
            document.getElementById('charCount').textContent = '0';
            showToast(STATE.currentLanguage === 'zh' ? '已清空' : 'Cleared', 'success');
        });
    }
    
    // 比例选择
    document.querySelectorAll('.ratio-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.ratio-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            STATE.selectedRatio = btn.dataset.ratio;
            updatePromptDisplay();
        });
    });
    
    // 时长选择
    document.querySelectorAll('.duration-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.duration-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            STATE.selectedDuration = btn.dataset.duration;
            updatePromptDisplay();
        });
    });
    
    // 折叠功能
    document.querySelectorAll('.collapsible .section-title').forEach(title => {
        title.addEventListener('click', () => {
            title.parentElement.classList.toggle('collapsed');
        });
    });
    
    // 主题切换
    document.getElementById('themeToggle').addEventListener('click', () => {
        STATE.currentTheme = STATE.currentTheme === 'light' ? 'dark' : 'light';
        document.body.dataset.theme = STATE.currentTheme;
        saveToLocalStorage();
    });
    
    // 语言切换
    document.getElementById('languageSelect').addEventListener('change', (e) => {
        STATE.currentLanguage = e.target.value;
        updateLanguage();
        renderTemplates('all');
        renderHistory();
        updatePromptDisplay();
        saveToLocalStorage();
    });
    
    // 复制按钮
    document.getElementById('copyBtn').addEventListener('click', () => copyToClipboard());
    
    // 保存按钮
    document.getElementById('saveBtn').addEventListener('click', saveToHistory);
    
    // 导出按钮
    document.getElementById('exportBtn').addEventListener('click', exportPrompt);
    
    // 分享按钮
    document.getElementById('shareBtn').addEventListener('click', sharePrompt);
    
    // 重置按钮
    document.getElementById('resetBtn').addEventListener('click', () => {
        STATE.subjectText = '';
        document.getElementById('promptDisplay').value = '';
        
        Object.keys(STATE.selectedTags).forEach(key => {
            STATE.selectedTags[key] = [];
        });
        
        renderAllTags();
        updatePromptDisplay();
        
        showToast(STATE.currentLanguage === 'zh' ? '已重置' : 'Reset', 'success');
    });
    
    // 清空历史
    document.getElementById('clearHistoryBtn').addEventListener('click', clearHistory);
    
    // 模板分类切换（需要委托事件，因为有两组标签）
    document.getElementById('templateTabs').addEventListener('click', (e) => {
        if (e.target.classList.contains('template-tab')) {
            // 移除当前显示的标签组中的active类
            const currentTabGroup = STATE.currentMode === 'image' ? '.tabs-image' : '.tabs-video';
            document.querySelectorAll(`${currentTabGroup} .template-tab`).forEach(t => t.classList.remove('active'));
            
            // 添加active类到被点击的标签
            e.target.classList.add('active');
            renderTemplates(e.target.dataset.category);
        }
    });
}

// ==================== 初始化 ====================

function init() {
    // 从本地存储加载
    loadFromLocalStorage();
    
    // 从URL加载分享
    loadFromShareUrl();
    
    // 渲染标签
    renderAllTags();
    
    // 渲染模板
    renderTemplates('all');
    
    // 渲染历史
    renderHistory();
    
    // 初始化事件监听
    initEventListeners();
    
    // 初始化键盘快捷键
    initKeyboardShortcuts();
    
    // 更新提示词显示
    updatePromptDisplay();
    
    console.log('✨ 提示词大师已初始化 / Prompt Master initialized');
    console.log('💡 快捷键: Ctrl+S保存 | Ctrl+C复制 | Ctrl+E导出 | Ctrl+R重置');
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

