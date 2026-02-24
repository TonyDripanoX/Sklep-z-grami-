const games = [
    { title: "NBA 2K25", price: 299, promo: true, category: "sport", img: "https://image.api.playstation.com/vulcan/ap/rnd/202406/0521/47126dbd889a804f04e5b80ea35973622b041c060c9e1249.jpg" },
    { title: "Tekken 8", price: 210, promo: true, category: "walka", img: "https://cdn.dlcompare.com/game_tetiere/upload/gameimage/file/tekken-8-file-2e6e176c.jpeg.webp" },
    { title: "Cyberpunk 2077", price: 250, promo: false, category: "rpg", img: "https://gaming-cdn.com/images/products/840/616x353/cyberpunk-2077-pc-game-gog-com-cover.jpg?v=1748447631" },
    { title: "GTA V", price: 99, promo: true, category: "akcja", img: "https://image.api.playstation.com/vulcan/ap/rnd/202203/0302/bZ1JTRXzoyl3hkcsloKcCgdB.jpg" },
    { title: "Spider-Man 2", price: 250, promo: false, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREwtVs0ASj9v4oQuPd8LNCMPtPqdGiqC16Zg&s" },
    { title: "FC 25", price: 280, promo: true, category: "sport", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGRfD6DOTHrSvpvcDQTo8m0T9NZ9polRCvBQ&s" },
    { title: "Elden Ring", price: 220, promo: false, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_kRjfLATL_PA47P8SnMZ4ajm4Ardg9gFDJQ&s" },
    { title: "Wiedźmin 3", price: 120, promo: true, category: "rpg", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.png" },
    { title: "God of War", price: 180, promo: true, category: "akcja", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1tmu.png" },
    { title: "Alan Wake 2", price: 230, promo: false, category: "akcja", img: "https://cdn1.epicgames.com/offer/c4763f236d08423eb47b4c3008779c84/EGS_AlanWake2_RemedyEntertainment_S1_2560x1440-ec44404c0b41bc457cb94cd72cf85872?resize=1&w=480&h=270&quality=medium" },
    { title: "Ghost of Tsushima", price: 250, promo: false, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMdNZKiQwQEfHz8ZHkESS-D_ANr6UmqwW88w&s" },
    { title: "Red Dead Redemption 2", price: 210, promo: true, category: "akcja", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1q1f.png" },
    { title: "Horizon West", price: 210, promo: false, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpKI7gLj_CVxAqkwk8RFh1t6tJQUvBS3VrZQ&s" },
    { title: "Dead Island 2", price: 150, promo: true, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtPABP69pzHBpNds77AJFXcCmtjCptwBS5hw&s" },
    { title: "Mortal Kombat 1", price: 220, promo: false, category: "walka", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjz5VfaKfhU1dUqKmeFmkcwCpCIh34Yy6PKA&s" },
    { title: "Hades", price: 90, promo: true, category: "rpg", img: "https://cdn1.epicgames.com/min/offer/2560x1440-2560x1440-5e710b93049cbd2125cf0261dcfbf943.jpg" },
    { title: "Final Fantasy VII", price: 160, promo: true, category: "rpg", img: "https://cdn1.epicgames.com/offer/6f43ab8025ad42d18510aa91e9eb688b/EGS_FINALFANTASYVIIREMAKEINTERGRADE_SquareEnix_S1_2560x1440-85f829541a833442eaace75d02e0f07d" },
    { title: "AC Mirage", price: 190, promo: true, category: "akcja", img: "https://cdn1.epicgames.com/offer/9bcf5a4dc1d54cb6ab1a42f3a70c5cf4/Carousel_BoxArt_1200x1600_1200x1600-38bda67bb1290f58e8a18ddc38a3c0ec" },
    { title: "Starfield", price: 290, promo: false, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkjwsZN9c6hidyLldMr5WGmi6LrqGCSkfMAA&s" },
    { title: "Dead Space", price: 120, promo: true, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg87hhOaqII0nkzLc2anSnOA1MN9s9XYTKkQ&s" },
    { title: "Hogwarts Legacy", price: 240, promo: false, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE2cohQ_b7vP7eUSrQ3pJnt1pTI18qd37oiQ&s" },
    { title: "Days Gone", price: 80, promo: true, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi4fmB0PN2F2HXALK8wYEECj3JlysM27Ds3Q&ss" },
    { title: "Borderlands 3", price: 50, promo: true, category: "strzelanka", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGLl9XTiN_W5wUhr1YoVxGtSMdrzvTSv-p7Q&s" },
    { title: "Metro Exodus", price: 40, promo: true, category: "strzelanka", img: "https://cdn2.unrealengine.com/metroexodus-pcenhancededition-s1-2560x1440-26d6d2b0fe2a.jpg" },
    { title: "Hitman 3", price: 150, promo: false, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREJMa3B11QiHEYStKff3ksZvQPUW-2w9ijqg&s" },
    { title: "Death Stranding", price: 110, promo: true, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDRRs9uzlFTetkrVSVsKbngSygkRHJUgxNUA&s" },
    { title: "Lords of the Fallen", price: 180, promo: true, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9U1QbJ6dgpLrfP961BtGpERWGcMG2XAB1Jw&s" },
    { title: "Mass Effect", price: 90, promo: true, category: "rpg", img: "https://cdn1.epicgames.com/offer/2a535f0e7c754dbe9157bf96adc62d56/EGS_MassEffectLegendaryEdition_BioWare_S2_1200x1600-c8286ed1e08b413e7cbdc190db5a589a" },
    { title: "Remnant II", price: 130, promo: true, category: "strzelanka", img: "https://cdn1.epicgames.com/offer/aa598567414d42378187b8861da550f7/EGS_RemnantIITheForgottenKingdom_GunfireGames_AddOn_S1_2560x1440-a17d608d2ba1233a6e4bdd25025e2b60" },
    { title: "Outer Worlds", price: 60, promo: true, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZa2UTlbH4AbSAWxi9_8vrNu0KULuZLkFqpg&s" },
    { title: "Black Myth: Wukong", price: 250, promo: false, category: "rpg", img: "https://ocdn.eu/pulscms/MDA_/580d3521ff47aa3313269dccd869f80d.jpg" },
    { title: "Silent Hill 2", price: 210, promo: false, category: "akcja", img: "https://cdn1.epicgames.com/spt-assets/f551e4fb31b34bd19991a31ed23522b1/silent-hill-2-19wjd.png" },
    { title: "Cyberpunk 2077: Phantom Liberty", price: 120, promo: true, category: "rpg", img: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/CP2077_PhantomLiberty_Product_Landscape_Image_2560x1440_PL_2560x1440-2cc6fb6a577c9d05019bb84864ac7fe6" },
    { title: "Ghostrunner 2", price: 140, promo: true, category: "akcja", img: "https://gaming-cdn.com/images/products/14820/orig/ghostrunner-2-deluxe-edition-deluxe-edition-pc-game-steam-europe-cover.jpg?v=1698331519" },
    { title: "Baldur's Gate 3", price: 250, promo: false, category: "rpg", img: "https://images.gog-statics.com/0a805be8cf3d0848483595fb492b2f99d6def432e2fb9ed42c029cb38f9ccfdd.jpg" },
    { title: "Helldivers 2", price: 170, promo: false, category: "strzelanka", img: "https://gaming-cdn.com/images/products/9575/orig/helldivers-2-pc-game-steam-europe-us-canada-cover.jpg?v=1732563825" },
    { title: "Doom Eternal", price: 80, promo: true, category: "strzelanka", img: "https://cdn1.epicgames.com/offer/b5ac16dc12f3478e99dcfea07c13865c/EGS_DOOMEternalDeluxeEdition_idSoftware_Editions_S1_2560x1440-12a6ff734f43f831e6b90eec8e411b21" },
    { title: "Assassin's Creed Shadows", price: 280, promo: false, category: "akcja", img: "https://cdn1.epicgames.com/offer/14a28903e3d14bd5aa3e6dbf10868126/EN_EGST_StorePortrait_1200x1600_1200x1600-a010fb65414cbbc48e055d1f6eac41b8" },
    { title: "Resident Evil 4 Remake", price: 190, promo: true, category: "akcja", img: "https://image.api.playstation.com/vulcan/ap/rnd/202401/2906/df8c296e89570961418f21078c1f2a347e1919c334f38ace.jpg" },
    { title: "Tekken 7", price: 60, promo: true, category: "walka", img: "https://image.api.playstation.com/cdn/EP0700/CUSA06014_00/60LMXmTtlbr3RwGglLc9awmBpcFRCC5S.png" },
    { title: "Marvel's Wolverine", price: 299, promo: false, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn_OVq8_xzy1bJ9fLxuZu3bAvOK49FQdoHbg&s" },
    { title: "Street Fighter 6", price: 220, promo: false, category: "walka", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLy2Yn1qjgz6O-_cY_6ruiKckJZxr86bxQuw&s" },
    { title: "F1 24", price: 260, promo: true, category: "sport", img: "https://cdn1.epicgames.com/offer/edffc5fcc62140a7afd239d9e65df463/EGS_F124_Codemasters_S2_1200x1600-4640c5c849df939a2303ab872d618530" },
    { title: "Minecraft", price: 110, promo: false, category: "akcja", img: "https://gaming-cdn.com/images/products/442/orig/minecraft-java-bedrock-edition-pc-mac-cover.jpg?v=1769503807" },
    { title: "Assassin's creed syndicate", price: 50, promo: true, category: "akcja", img: "https://cdn2.unrealengine.com/Diesel%2Fproductv2%2Fassassins-creed-syndicate%2Fhome%2FACS-STD-2560x1440-635b7b6c86f18730071426375e7c4fe0bd831ddd.jpg" },
    { title: "Valorant (Points)", price: 100, promo: false, category: "strzelanka", img: "https://gaming-cdn.com/images/products/13053/orig/valorant-100eur-11000-riot-points-pc-cover.jpg?v=1768550803" },
    { title: "League of Legends (RP)", price: 80, promo: false, category: "rpg", img: "https://gaming-cdn.com/images/products/13057/orig/league-of-legends-100eur-13500-riot-points-pc-cover.jpg?v=1768739988" },
    { title: "Call of Duty: Black Ops 6", price: 320, promo: false, category: "strzelanka", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2933620/page_bg_raw.jpg?t=1765489042" },
    { title: "Star Wars Outlaws", price: 240, promo: true, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfe9NBa5Zq4yN_l2OKJuCVo8J6MLqNI9lLrg&s" },
    { title: "Alan Wake Remastered", price: 90, promo: true, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm-GwmV1LCS_NG8ysM5eX74fI7d3hkTxu8pg&s" },
    { title: "Ghostwire: Tokyo", price: 119, category: "akcja", img: "https://cdn1.epicgames.com/offer/a93cd6111251461c953776a0c4ea4d80/EGS_GhostwireTokyoWide_2560x1440-4bc1a83c819408d33e29e61f1a9d66e4" },
    { title: "Elex II", price: 89, category: "rpg", img: "https://cdn2.unrealengine.com/egs-elexii-piranhabytes-g1a-00-1920x1080-a2f72926cf88.jpg" },
    { title: "SnowRunner", price: 75, category: "sport", img: "https://cdn1.epicgames.com/2744acda6a2e493e9894b389b6564df7/offer/Diesel_productv2_snowrunner_home_SnowRunner_EpicGames_PortraitImage_860x1148-860x1148-bdf591a23e5a348671dc2a77465d0ba6c5871d68-860x1148-5a5adeae2140a3f0b5586750f70bf8e2-860x1148-5a5adeae2140a3f0b5586750f70bf8e2.jpg" },
    { title: "Deathloop", price: 99, category: "akcja", img: "https://cdn1.epicgames.com/salesEvent/salesEvent/EGS_DEATHLOOP_ArkaneStudios_S1_2560x1440-bf6d342edbd2411ccf24e326852fca93" },
    { title: "Outriders", price: 65, category: "rpg", img: "https://cdn1.epicgames.com/offer/c6e54ebd92da4ee8819c1c0956cebdc4/EGS_OUTRIDERSCOMPLETEEDITION_PeopleCanFly_Editions_S2_1200x1600-cd4429747b93cbdde8a5a5595ace8185" },
    { title: "AO Tennis 2", price: 55, category: "sport", img: "https://image.api.playstation.com/vulcan/img/cfn/113077zKmM0_BTrHtajhtubzthq4LowiOJMy-swoapwB0r_w-hc8USTCCPNSCtAMOhfi62XdxEUQx-S4MbYfIEsv1Yo0m0y6.png" },
    { title: "Atomic Heart", price: 189, category: "akcja", img: "https://image.api.playstation.com/vulcan/ap/rnd/202209/2815/wQEe1u0VwuBPArynFWFpEHqZ.jpg" },
    { title: "GreedFall", price: 49, category: "rpg", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/606880/capsule_616x353.jpg?t=1727794180" },
    { title: "Super Mega Baseball 4", price: 139, category: "sport", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGBpRw1odfY0zw3yLAeMqj-ZLxMaQFs8QA_w&s" },
    { title: "Shadow of the Tomb Raider", price: 79, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxLbGKqfoqulvahNBAmUYxby1E7gIXBi02AA&s" },
    { title: "Pathfinder: Wrath of the Righteous", price: 125, category: "rpg", img: "https://cdn1.epicgames.com/salesEvent/salesEvent/EGS_PathfinderWrathoftheRighteous_OwlcatGames_S1_2560x1440-b9213288aef2dfaeb4ed00b86d0f7ff4" },
    { title: "Descenders", price: 45, category: "sport", img: "https://image.api.playstation.com/vulcan/ap/rnd/202007/2913/wcgJXG9S9tWOJAqgVc3AmNzm.png" },
    { title: "Evil Within 2", price: 59, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKAG5gaTdXPh9PfdhfCuOXZafi54CltMb2iw&s" },
    { title: "Nioh 2", price: 85, category: "rpg", img: "https://image.api.playstation.com/vulcan/img/rnd/202011/0623/rV8N0pmXMx48TNK1m3JO0A47.png" },
    { title: "Tour de France 2024", price: 179, category: "sport", img: "https://cdn1.epicgames.com/spt-assets/dfa6d8f4d0d6446098f920758adee86c/tour-de-france-2022-offer-322ic.jpg" },
    { title: "Watch Dogs: Legion", price: 69, category: "akcja", img: "https://cdn1.epicgames.com/0a84818055e740a7be21a2e5b6162703/offer/WatchDogs_Legion_Store_Portrait_1200x1600-1200x1600-a6b2d4cce489aeeb87bad4a6db168bed.jpg" },
    { title: "Scarlet Nexus", price: 95, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm3BfDSTR7Bai2aWoabEgTQpXAuCgcmuKDDQ&s" },
    { title: "Rugby 24", price: 159, category: "sport", img: "https://cdn.xzone.pl/p/ps4/rugby-24/rugby-24-ps4-699-2560w.webp" },
    { title: "Control: Ultimate Edition", price: 109, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjTK8iPtjQTHHIOio2mq3EChm224BccqVrbw&s" },
    { title: "Tales of Arise", price: 115, category: "rpg", img: "https://gaming-cdn.com/images/products/5870/orig/tales-of-arise-pc-game-steam-cover.jpg?v=1710427647" },
    { title: "Steep: X Games", price: 39, category: "sport", img: "https://gaming-cdn.com/images/products/12491/orig/clouds-sheep-2-xbox-series-x-s-xbox-one-game-microsoft-store-europe-cover.jpg?v=1739371764" },
    { title: "Wolfenstein II", price: 55, category: "akcja", img: "https://image.api.playstation.com/vulcan/ap/rnd/202009/3018/MwvmVsIf2RIrC9LrHcilGzmu.png" },
    { title: "Dark Souls III", price: 139, category: "rpg", img: "https://image.api.playstation.com/cdn/EP0700/CUSA03365_00/OFMeAw2KhrdaEZAjW1f3tCIXbogkLpTC.png" },
    { title: "Fishing Sim World", price: 49, category: "sport", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbspY83GWIH3oZctT1-yJe41BEzw-Ozl3Wpw&s" },
    { title: "Just Cause 4", price: 45, category: "akcja", img: "https://image.api.playstation.com/vulcan/img/cfn/113078CkC2Cz25vIA5Njy6t3jvH4FzATVSYX_kB_cn0CZSxUvu4NP5OBWt_H7wdi1hlqF04O-bPuOM17h7WCEx4R_BIepg_E.png" },
    { title: "Code Vein", price: 75, category: "rpg", img: "https://image.api.playstation.com/vulcan/img/cfn/11307UqLyfCmRSM3Q81RhOLq-ZnDfees4_4E4loTz1wWPh6Mmg2TLjDwH3jTTpOEWuybrJCviu6zEu8PHIRfJNf-pvk6_S0t.png" },
    { title: "WRC Generations", price: 119, category: "sport", img: "https://image.api.playstation.com/vulcan/ap/rnd/202208/1809/wIEeUy8bB3FC8DMPMHnCxulJ.jpg" },
    { title: "Metro 2033 Redux", price: 35, category: "akcja", img: "https://cdn1.epicgames.com/offer/petunia/metro_2033_epic_tile_2560x1440_2560x1440-c488c769949603c48c185a6f0800e9ba" },
    { title: "Steelrising", price: 129, category: "rpg", img: "https://image.api.playstation.com/vulcan/ap/rnd/202405/0208/c56f18fb92e2d0099051d5f582e804e1c202b8eadc0bea23.png" },
    { title: "Hunting Simulator 2", price: 85, category: "sport", img: "https://image.api.playstation.com/vulcan/ap/rnd/202006/1015/1RV30KXhdw5hjtjW5jxDA5rs.jpg" },
    { title: "Borderlands 3", price: 59, category: "akcja", img: "https://cdn1.epicgames.com/catnip/offer/BL3Wide_2560x1440-2560x1440-462318f36bee20de4412e111ef72dc62.jpg" },
    { title: "The Surge 2", price: 49, category: "rpg", img: "https://image.api.playstation.com/vulcan/img/cfn/11307o8IJrYqfwbEgxKcU9dKOh5TYbBhmzrjS8xT00UM85Ro7ThWR37SDJTW8zTn8ndoTWP_pj0InETfKUnlMbv4hGwlfhMk.png" },
    { title: "Lonely Mountains: Downhill", price: 39, category: "sport", img: "https://image.api.playstation.com/vulcan/ap/rnd/202205/0509/FYSOgLbl8BcxS2vNhJAOIR3J.png" },
    { title: "Dishonored 2", price: 45, category: "akcja", img: "https://cdn1.epicgames.com/offer/1dcddbcc334945c48353b75a8fce5e5e/EGS_Dishonored2_ArkaneStudios_S2_1200x1600-96a53bbf6b94c5c93e568faebeffeb69" },
    { title: "Mass Effect Legendary Edition", price: 149, category: "rpg", img: "https://image.api.playstation.com/vulcan/ap/rnd/202101/2517/xK2b8gY5A5oyYlc1pnUUVEm5.png" },
    { title: "Handball 21", price: 65, category: "sport", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkf7-_-hUseRdRIAZGt5DLUcv5JKC9lRZCcA&s" },
    { title: "Rage 2", price: 55, category: "akcja", img: "https://cdn1.epicgames.com/2736ab9fec9c4a93a7a2872ed5154d4b/offer/egs-rage2-idsoftware-s1-2560x1440-6c0e47266975-2560x1440-17dce1a4b7078e52a2d710deb8f23a63.jpg" },
    { title: "Vampyr", price: 39, category: "rpg", img: "https://image.api.playstation.com/cdn/EP4133/CUSA03468_00/DPDMxx9gbLmaq5oR8eQFJAVHRSOg6gvX.png" },
    { title: "Dakar Desert Rally", price: 129, category: "sport", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc7Mb759KrDLZHGeG0t73HattpT13C6f53DA&s" },
    { title: "Sniper Ghost Warrior Contracts 2", price: 89, category: "akcja", img: "https://cdn1.epicgames.com/spt-assets/dee9e5644f304278bfbf2c45144d354b/sniper-ghost-warrior-contracts-2-rvgk4.png" },
    { title: "Outward: Definitive Edition", price: 79, category: "rpg", img: "https://image.api.playstation.com/vulcan/ap/rnd/202204/2613/zJlCf1kPDlNChfspeL2EeDj6.jpg  " },
    { title: "Olympic Games Tokyo 2020", price: 59, category: "sport", img: "https://image.api.playstation.com/vulcan/ap/rnd/202105/2700/qgjRzM8tVqLIvfjQJL4m65yi.png" },
    { title: "Prey", price: 49, category: "akcja", img: "https://cdn1.epicgames.com/salesEvent/salesEvent/EGS_Prey_ArkaneStudios_S1_2560x1440-66103490180b56a8a132ae2487e18f2f" },
    { title: "Mortal Shell", price: 65, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpSUpNRTx8A-bT-FiSr2C3zyfHeNiFuyI8yA&s" },
    { title: "Monster Jam Steel Titans 2", price: 119, category: "sport", img: "https://image.api.playstation.com/vulcan/ap/rnd/202011/2017/HiVnLnF5S01ZPLgXyDHnRsuK.png" },
    { title: "Ghostrunner", price: 69, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdTKZhleEcL9D35tM5olWx0Ex8wxeO0i-jVA&s" },
    { title: "Lord of the Rings: Gollum", price: 89, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSci6oKGvXhadGRdCUdhEt76zdkq2CNhFb6UA&s" },
    { title: "Instant Sports All-Stars", price: 75, category: "sport", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm4UHv39zTyXXal7JjrJv1tgDRWBxT3EDZ6A&s" },
    { title: "Remnant: From the Ashes", price: 85, category: "akcja", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Xj768UbyYrA4h6n4OrxmQLRCeq-1NHZgxw&s" },
    { title: "Kingdoms of Amalur: Re-Reckoning", price: 69, category: "rpg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpd_iRqcciXzDcAcqb3fwkeUSiTnZCkh9vUw&s" }
    ];

const btn = document.getElementById('load-games');
const display = document.getElementById('games-list');
const szukaj = document.getElementById('search-input');

function renderGames(gamesToDisplay) {
    const html = gamesToDisplay.map(({ title, price, img, promo }) => `
        <div class="game-card">
            <img src="${img}" alt="${title}">
            <div class="game-info">
                ${promo ? '<span style="background: red; padding: 2px 5px; border-radius: 3px; font-size: 10px;">PROMO</span>' : ''}
                <h3>${title}</h3>
                <p>${price} PLN</p>
                <button class="buy-btn" onclick="addToCart('${title}')">Kupuję</button>
            </div>
        </div>
    `).join("");
    
    display.innerHTML = html;
    }

    btn.addEventListener('click', () => {
        renderGames(games);
    });

    szukaj.addEventListener('input', () => {
        const term = szukaj.value.toLowerCase(); 

        const filtrowanie = games.filter(game => 
            game.title.toLowerCase().includes(term) 
        );

        renderGames(filtrowanie); 
    });

    function addToCart(gameTitle) {
        let cart = JSON.parse(localStorage.getItem('myCart')) || [];
        
        cart.push(gameTitle);

        localStorage.setItem('myCart', JSON.stringify(cart));
        document.querySelector('#cart-counter span').innerText = cart.length;

        alert(`Dodano do koszyka: ${gameTitle}! Masz już w nim ${cart.length} gier.`);
    }

    function filterByCategory(cat) {
    if (cat === 'all') {
        renderGames(games); 
    } else {
        const filtered = games.filter(game => game.category === cat);
        renderGames(filtered); 
    }

    }
        function SortByPriceT() {
    const posortowane = [...games].sort((a, b) => a.price - b.price);
    
    renderGames(posortowane);
    }

    function SortByPriceD() {

        const posortowane = [...games].sort((a, b) => b.price - a.price);
        
        renderGames(posortowane);   
    }

    function obliczSume() {
        let koszyk = JSON.parse(localStorage.getItem('myCart')) || [];

        let sumakosza = 0;

        koszyk.forEach(tytuł => {   
            const znalezionaGra = games.find(g => g.title === tytuł)

            if (znalezionaGra) {
                sumakosza += znalezionaGra.price
            } 
        });
        alert("Do zapłaty: " + sumakosza + " PLN");
    }
    function wyczyscKoszyk() {

        localStorage.removeItem('myCart');

        cart = []; 

        const licznikSpan = document.querySelector("#cart-counter span");
        if (licznikSpan) {
            licznikSpan.innerText = "0";
        }

        alert("Wyczyszczono kosz");
    }