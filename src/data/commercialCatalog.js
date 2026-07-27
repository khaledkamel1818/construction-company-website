const printerImages = {
    "HP Color Laser MFP 178nw": "https://lh3.googleusercontent.com/sitesv/AG8ngQUIBGhoZ6psqfHfSRa8wms3IJ3yM9pbwnXikp_bLGrQg-s83tWHHFsKbcFSVLOhbR2G148gkA6dOW84KS7YDqwfFqpwHCibLHHWp2x0PcUC5J5SfY_QEsRHg-w0U4YSG97mUvF4357nEFNWNSvlVVsjGBlim6Z3hHa2YjDidyHjSIGCAPZtyPEoAtPIQpdFG4EJOn7KyWKcoU0tYWhTR3jzyvdDfHS4kZqv_sao4n8=w1280",
    "HP Color Laser MFP 179fnw": "https://lh3.googleusercontent.com/sitesv/AG8ngQUzCL7ne30JK7UxVvNCFuWVqVIfTVOPuHx2JFf3PbNpJmklLL-PVetYOeFsFwsLKdT_Rz-cHs9xYbr5WpnWWXjnhG8LkmIBIQDadZX7ble0IO867opOIQnY-_nZsmkxHga1t3aXleUSeBNdKPwG3wIudQuQlpgjyFPwyL9Itdp7nn_kwYovPyve7TS708qs8Hj-uUS6fQaQqXWbK_iKLKhFy8gecNalNrqq5aJ_1L4=w1280",
    "Canon i-SENSYS MF651Cw": "https://lh3.googleusercontent.com/sitesv/AG8ngQW31qDjxd_T2TSmhir6J_1EynGx2HjSEGAYA-bPcDKaORwKmPfj_GPgud7m0OXdoRzq3frrJvzifppgQ5FoLFp9C2B7qX44E_Xz1JJz2MRhCvF0GrVO-vp-FtK6RV_mIyWWub7JmpYRGpLWJcepqQN1qJeFWNjhmgF_EnTInrOFJdqVw2Ck4nH54s3lt6-BErIcWQhm602ok-frLotv9TEi933U6asbNFYTeMc_=w1280",
    "Canon i-SENSYS LBP631Cw": "https://lh3.googleusercontent.com/sitesv/AG8ngQXYDtX4bzVqaehRrCr4S329WXX0Q_6vtUHCIEJ33nn5K4uPQ0KlSw2BLEoBHdUMllj_5lpM59GuYjadfSgrXjSEEnmzIMxFXoW9qIQ3aQLLkhGocS4J1VQog3J2d03R3Bx5KCxVbPsLHVv-OWpdHpNmu6tWcJQZQ8hj9V2-rnPXvFvuLyHNXStZM3dDdqB3dTUhMxj2I1mB7tv8sbrUvKqH_2R0rNnrK6FnsyHo=w1280",
    "Brother HL-L2365DW": "https://lh3.googleusercontent.com/sitesv/AG8ngQUxry_ZQz2zizTyyZPkPgcPsnb-_WttCRC0TwJvXw51ZsO9RPFmJUDW9NGNDaFkSQ4JKMAjk-KLRVQQ0n0uFA3Mcirvoke5r3MsStId0_ODHIPfm9qfzIXlIKEvkIE2f9jgsjG-bZbL_dov_gGpDtDfc4Vpt0TPHy4K1h8C-JRwxZb7lpB6qCtJ8GY3A9zjBdcoeQjxZHJkDVN1IK0Sf6PQyShckizNjk0G-89wUac=w1280",
    "Canon i-SENSYS LBP6030": "https://lh3.googleusercontent.com/sitesv/AG8ngQX46H_DzgdWUAf0QcdJ3MlkcRfsXqtiEzTDkeI15Tpxj8pHJy9qdl5_CJU_ceWzyIQWEESRh8VWa_91HTb9M1BEbWDo9L1xn4TBWNogZqLrl2Q6Zv8U795XazdZt3AxNHiPF30ZjJ3Yu8-yM4uObJx-Yh4cjeIaUzCJYI6oxUGyybcto4M9tfv0X744vz0piB2DdHW3W3-i8oCzYY4gC4JPcHBC2qKyU4jQn-EaPpQ=w1280",
    "Canon i-SENSYS LBP233dw": "https://lh3.googleusercontent.com/sitesv/AG8ngQXnKl6Zj-B1vX8sZ0Uil55UXg8pnSSOVsRahw20yhD21JYXmZHrnLFN_Oy-od0GXfR8J0iMMOkacqiXnWHJBoxwD5oEhp7-0b3zD-VzJOrc2EZwLXj5ppSy0ugc_SB338w-hFowT5Whr83lPTbWCJRLM26XchInJDMNLW1W5Ri7NzrX74svEyFH0X_ggOlVqA4HMyjxUDuNPHlEfxCzmPkGZXiDYXn6fGb4XrAR=w1280",
    "Canon i-SENSYS LBP246dw": "https://lh3.googleusercontent.com/sitesv/AG8ngQV3x7XSfm2FD55dpbmtTaEGVLT4PTzoVvMpdvKliDRsmKpKHLM9z6ssnArHf2Ue8k3FLkSj4L1xURkaCkZsfAv4dBx-9xFeM1mqeySIwHbEuZiAXR3lMi1alpOywHLbfwHl4TQPF9vlxqzAi1MvE9mkhw9-WvA52L-98ZB1P2rQla_0KEJa1J6lxvpjnlKkTEOMJ4HijxWJ8p_9xKXhalkXIdqQNF85IUO68asS4LE=w1280",
    "HP Laser 107a": "https://lh3.googleusercontent.com/sitesv/AG8ngQW3Ft8BURZ-9WZRUTO6s4r-OjAe-B4e-i4yaWimK3b9noNbl2xGdZ6DTDO-lPS6vCw2C6PqHXDxmkAxgTsZxlyTIepPnbfBSKxkAd_sSAOv5Y1r_mFAf0lcftUVwzXN2zNH4mDuHQHqX2Qc8srAA9yPLvhijo5Yini1tcjMf2PIZSZYbVRljwG5d1Ohmt0zIqDmAq_1ts-b62vNzHkIH2-ViyrYAHbDiX_nuZrQRSU=w1280",
    "HP Laser 107w": "https://lh3.googleusercontent.com/sitesv/AG8ngQU3PnoAfq2VoGE9QPumllOBc1KIMm4eGonItmHtuZkp_iI_BtyF9So4lnqa7TDU_Cn3p-fD030FKRSdn3eut1FwVEUAU_gQGwhNAOCraJpGXiToJ9wCVCznDPAq7VqPQIfahWKtVMtFuTAB_PNQRS8C4y1uWnVkqGuPRb8BzTiYtW0c5lsjAsmuKKcLXLaqcfWQ0YhzNa1w5RLOAJlFhmy10r_MQf7FIicBOinKTy8=w1280",
    "HP LaserJet Pro MFP M426fdw": "https://lh3.googleusercontent.com/sitesv/AG8ngQU_YB7uNFQ_gPVQx7IPsWT47iKnDwhf-hWy8Pfj69F40Co6TTAaZbb1yBfd2vxmKYQzKfTpmbG8gnSfatu1-HmebM2WGT79i7Z9XEzwAHg5CvzRburGOUGkop2sm79izmcaQkzq9n3z0u5TfCG_ncniprG2Z8lI9S63ZpzqWBUIAMPY4mMFAUmnVhTzPKIndEKi_HbUuTPbFwUVZMT5s6fND-vbPdx1KD9j6gitR9Q=w1280",
    "Canon imageRUNNER 1435i": "https://lh3.googleusercontent.com/sitesv/AG8ngQUggFBs0jkw5QEG9SjFFveM_1D_W5wQawzpwkAoGDUc4d1vv50chPjyRkWZVQy8P3PHG956QaGC2-hr0yO4o0kaU1I5l8aDw0ZA_Yi1IW6NkNF0ngAobx8xmTj3RA_lCTONmn7QuO9HypWqUfqwzAXRPx8LkRc-tu3b5nIoji0oY77HRZ0IPLJu7y4XAjKU0-qOg-k_imfrpHmwSdi7Ad2lc3wFMAo98L7bHmQxTq0=w1280",
    "HP LaserJet MFP 137fnw": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=900&h=650&fit=crop",
};

const inkImages = {
    "HP Laser Toner": "https://lh3.googleusercontent.com/sitesv/AG8ngQVjLaAAfqC9F2DaGp4SUN64ia7ZpJ-xqrYS0vsTQPHIrJMikGLTQIwjitFlo1-cW-i1rDAg2FB3vITvtXV3CWHWYHVbpxhYGPiyUOD3A_utH8RpoOe91j5IvNGDyMuwglqkvF6ebbYO4xL5cwW1xw_0rdb4BMWQfzuPy0uJ1TLq1dd7Yg8Y2gMh45QLTeM=w1280",
    "HP Ink Cartridges": "https://lh3.googleusercontent.com/sitesv/AG8ngQUHjkd92JRVUZqvCntvAtWCqcT6K-xya_YNpL77TC4xMqkuJgWL3AWUAdHr4VnHrRxLdsNNYO3rKkVMhjzWJC2jf_0uqqZL9mdrjLxwjBbG8id_LlyqhywM4ojIeUA2-ofTQsOE6AzwODBCptDMwELqHL84564fAGRMUwgyig7zA3AHxYvTkjnxTZffJWIB-1W46BY5d0SYO_4NfN29TaBVMSueTR5dbYoYgAzlQUA=w1280",
    "Canon Toner": "https://lh3.googleusercontent.com/sitesv/AG8ngQUw7TDYNAiDY38Ael3ntj5HlxQVi88wInKqcjd0opcFAx9C0wfKnebi34eo65EjVEAlLDoFUokp9xzFNozZFEs5WHpMA0Q_WvHdMLS4Pj8lpL1kGuwuDLRqhjy6aAnSx5wI5Qc-nP1e2Qhgg05ir9J_fxxLIvNwBSBl4CEy-6Jta7tWJYnkttTFg1CvumsM8Y2OoaC_yUxbBllwK7z1nirLLQT-PXuHAeZCHZj9jJY=w1280",
    "Canon Ink Cartridges": "https://lh3.googleusercontent.com/sitesv/AG8ngQVRB4VpAW3xWgeLEhCuKa5RFJfzGbhMff2OiVKXBcqX2OTS0thq2j_oKxhaZQfoN7lszN_ahLt8vyB9S-QOCHGXfJuID455tEmQ-Jc8k9dKuiIOLudBPE80TW5FqL92Q0cNBZ186rO-phhdVfKuzdn3bYWLyw6mAJc1__I-B2MitY5ZZWkajX6dWyut=w1280",
    "Samsung Toner": "https://lh3.googleusercontent.com/sitesv/AG8ngQVcpOCzzfkU2Qrs1qZekEtybJbzIgaetDDwAWXvAOxOEvg8eMDs0qvSb7-8QNEWIwe6p_I7ZKylNdQPwLEiNtGS3BE84JWhSJow2tPZNvncrLrTPDGAFMYdBDQpCXFBCSEhXQ-bUhS3JPVb7Llxe6zccQnj0GwDyVWEGWmkiUuKpSmJMSJfWUibseiRSJ7_GLTj1lR-7kxFIsMPCXBLqTfRnfypJGWoZc0SqD4l=w1280",
    "Sharp Toner": "https://lh3.googleusercontent.com/sitesv/AG8ngQUfXRmvlyAtwefdi5fWox2RJjIyKIbriQwYaiIC6p-TqlU5RIMrt9dFetRiBqKv41Lvi3vXbmpCAL80_pezuunx8ZXUQRuMJhep-qBfR5CZagDUVcGhXgbrsx33eU97ZkkuWsrkGbQTc8aCGb6lp8gGirWTOmT1KRQx-eqhM0C4HcEXs40mbmLlRtGI=w1280",
    "Konica Minolta Toner": "https://lh3.googleusercontent.com/sitesv/AG8ngQV93xWXLgGSG3E4-zS0eYLbIIIvT1_ynwkp8ejqZPNISxSSkdiHo97L-d53bvcdRHnjcr6r3yZsQSWmzhbPgUpWqzp0v9qlypOBf4JrFnZ3W_B9zB-cxNu-mHLX7zAZ6Lceh6VUOkxUj0_FW38tCzJBNYS47ywK62Bo5cvtSzccyP8vrF67ozMEBDjf5uPFNOUEa21wtZMpePYf6JxPjTKT0K-rj484JBRQFI9SNwQ=w1280",
};

const copierImages = {
    "Canon imageRUNNER ADVANCE 8505": "https://lh3.googleusercontent.com/sitesv/AG8ngQWaZjP_vERJdBeX4iLSOGnGKGaWXmymk9HpHorzSANkWuZYex1q2HUAujo6zuSw8BLt5Es_PS_T4FTxJEmCPwwZHvDxTw7SeD2pDh12_P6arc4Du5ZbZg6lPlpAVACyTuKi-NMo464OK5gUsJd8JBqzgNdhfX03vPZ6dRWTVjR7lIzXs-DeuUkozG4SYSql4LPnipJWUEn6VR0mqji1QorcPj1HSfZZJ5AITQcmA10=w1280",
    "Canon imageRUNNER ADVANCE 8585": "https://lh3.googleusercontent.com/sitesv/AG8ngQVXQ_XttkleQVQRulmw4dS2Ui1EEUONTdvQOsxUKImPH1H9WzOP5i1JP_bas0ToyFd2D1Y3C_rHTkdik_dkDyJ5ErqCM78KTrQgP3-2aHnT_eCBar4a_M66KnBOpuPRMyegfg311nF_y0UK3M6YsCy7F014_gPtiw0Xt4y4ypdqH8wIJtUj_cgxfyjHdJxZikdD8O4CiOcfd0NgmoH772OlANeGOVITe0WE_pLMjIc=w1280",
    "Canon imageRUNNER ADVANCE 6575i": "https://lh3.googleusercontent.com/sitesv/AG8ngQWEXZp2RnwlbBkJQFTXvSHeuh0TRw0ZqBgybImt-jKj4FETzuDIEIb4hKofg9dZYHGugPIjkZ4ncKxL8xZacy4CoCE867D4ajyqZQwSk7aOqnDoigGeJycTwaWjBzJajp0oylyTQcAaRbUW6eTgkk-baMPbWh6LjbgEjyoWVIydmV6P0tWNp1acisDxKmgRmfKOq8vt3UWkQAtL92Gk-9oJaFWOX25I6KGi0EYgrZ4=w1280",
    "Canon imageRUNNER ADVANCE 6555i": "https://lh3.googleusercontent.com/sitesv/AG8ngQX52KQflh7z7Z2l-BPmzJUZeRj-25-E34hjXBUi1ycd8ME3NonDOX79aATR1EEjY7JAgsY8zrCNvgJ3-OR6JrxvUuBl80kKhXZ6udmU_o6HD-P5VtpFJzl54xGdDAlDKcLDPhP3sJ6oaB8EmbswDOL73M_F09Roa53FzU5WpyihW7OpRfopNC6AboCQWcOGEfcCd5MF-c5Nys0AlO-pgkXWp07h3Fpr5_5Uqm7JieQ=w1280",
    "Canon imageRUNNER ADVANCE 6565i": "https://lh3.googleusercontent.com/sitesv/AG8ngQXJ2AK7SZMNX8hvMdxbJxFtlmsTP0FsEQ7y3x_VCKqBhBhgPCkPvzBtwhWGBPfmFV3ltCXWOJAcHHJbizyaiZYQyOXRKjluVejGH19mI5fGEE050VQt40F0CfyjdpjSKPaaC4MB181VyLS4mhZip_9M-TdnO2vInULkRuKSLCZDGaKq7H0OnHcyWbfv8Z2qpsoGRbcGdQMUas58PJbly5QUwq3vt4i-tyJ27jS5Pqs=w1280",
    "Canon imageRUNNER ADVANCE 8285": "https://lh3.googleusercontent.com/sitesv/AG8ngQUnaw-c-ZWbY2Idz0StmfWGZiO41KMAA2qxTvaRW3lgqdb3iLEbulExA2x0agDi9TFKPFjK5sVaTACjkvOwe7d4Fb44NwBDwSICpInmMG-qyhkjtXXY8uOTSUiOhomJFGJi1V5-SpjeIVaKTXvmcJCaUVVXECZ1yeZ5bDSVE_Tj1DmNzul02Bu-JpDckS026CEvqvNVhlD4qeaxm7UQb82D4-JJiW4RT8GN0an3=w1280",
    "Canon imageRUNNER ADVANCE 8595i": "https://lh3.googleusercontent.com/sitesv/AG8ngQUq0CuEndY99jQKUAUT4GghfWm3rs7fA9Q-4y2u6TjIyrmxsOs59Bie4Dnrc10gg7wHQyLsMCt-j-nKoz0FKUkeGRfccB0MfkxfHP0M3_4xj1Z68usw-FyVMGqxt01DI3tzBiNtNwsaeoli4LzAivvhQuoMKFgwYDAWS-kKJwIlp3V2QbEhY8BdqsZ85qULx3rnZkRtNkVTwoKS_QTXh4HJglR7bpoCsrN0bXaT7b8=w1280",
    "Konica Minolta bizhub 458": "https://lh3.googleusercontent.com/sitesv/AG8ngQXBUKcDxkYFTT8UAchopKwlemRt0CRGsH68047CYo7kidPxTpXE9KuAqQFbiPNaTfrY5VsXbAM3DGkRwKHqUq4x58IJUmktpVxElYUyffC42CYh_NMET-DMPR97GAVuLpZJDnSN7j6w6MXfAb20rn74iFHveE_e4-mxqZo_LlXH9Kw4xTdJ3hVH-xceMCVurl7hAos25O-EdoX1swENS5a_crd26uf5dYgxV3BVL2E=w1280",
    "Konica Minolta bizhub 558": "https://lh3.googleusercontent.com/sitesv/AG8ngQWP-qrXr4fbrgbX8Jqbni_j4jHEcayPc3EVtSy5YGJaDCyGAdM3s1OCIYHjrHfhelU5k-efYtI-jpVUUexn5lCqfT6sbJnBZ11VeRtaukzMINabtFVrS6cef0ZrOZKhT8aZoU14kMClCoWovVgjjmmT1tJhe5jsks0P4dH-2-XosIk-cyRgZ7ICr04vost5xam_gwkuoRwHkLAdmx67S5UBbbJXaGU9PkgVzwKSXU=w1280",
    "Konica Minolta bizhub 658": "https://lh3.googleusercontent.com/sitesv/AG8ngQVFkYjRYaxTaMlmo-xIu-_YIf_IZwuJjYfLH7mhT9HHGF1l2LzWNDWT00OeaHKk-CUJWVVGxVDjWPsOhYmeNt8XYGPIoe3R8pvbc8xY4BUPwChqXM5rV9RC7KOGPA47TQ9pPSQNznLdRprWzxnr1ZDVsbS_1bBrsspGuGYzOZ6eSJb43yGeqiZZX4n9Npx9sATyRgpwRl4b_4dzTJw0eiJGsjbfl2ENZUwGcjA51FU=w1280",
    "Canon imageRUNNER 7086": "https://lh3.googleusercontent.com/sitesv/AG8ngQXoL6u2huh_gDGfKaC9JCerzCq0V4rGf89dBfyuwhBE8l4vv8C5ZWcHm29tLS33VVA1_nioOjondGjAx_mrgUpmoV_5PkEb9Yet3I1UJY71JzfpxTcZw9U8MmLHlVuFUuh4x_-_hKr_XqG8411inv5rudD1gsnHv-800w7-rwTX8XtSCu9ykBKwNG9FcRTlJo6yGdfH7LY2aPJ0g10oDHejoEerNW7jliPva1qZFR8=w1280",
    "Canon imageRUNNER 2535": "https://lh3.googleusercontent.com/sitesv/AG8ngQVlg1_lNzfba-48g8cvXgjAOtqwLt7nDsBwCcR7W3Dzu-WUceZamsTAx73BM4zrMg7p-P1DWyw1mSqKexG_qBClHB-2zLjccY3W4TVcr9POdHyei2ivPLneYxFfEbeK3c-4ERotuWx8pqDOlCetK4WFkdW-DzWYyG5elGNV_s2Cj_kJQgPIA03_Hc08UbH729HPZRMKs7O6R4hDtbnZUIwJszbF8SLa5RhIyormaeA=w1280",
    "Canon imageRUNNER 2530": "https://lh3.googleusercontent.com/sitesv/AG8ngQVlg1_lNzfba-48g8cvXgjAOtqwLt7nDsBwCcR7W3Dzu-WUceZamsTAx73BM4zrMg7p-P1DWyw1mSqKexG_qBClHB-2zLjccY3W4TVcr9POdHyei2ivPLneYxFfEbeK3c-4ERotuWx8pqDOlCetK4WFkdW-DzWYyG5elGNV_s2Cj_kJQgPIA03_Hc08UbH729HPZRMKs7O6R4hDtbnZUIwJszbF8SLa5RhIyormaeA=w1280",
};

export const commercialCategories = {
    printers: {
        slug: "printers",
        titleAr: "الطابعات",
        titleEn: "Printers",
        eyebrowAr: "حلول الطباعة المكتبية",
        eyebrowEn: "Office printing solutions",
        descriptionAr: "طابعات ليزر أحادية وملونة للاستخدام اليومي وفرق العمل، مع خيارات الطباعة والنسخ والمسح والفاكس.",
        descriptionEn: "Monochrome and color laser printers for daily use and workgroups, with print, copy, scan and fax options.",
        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=1600&h=900&fit=crop",
        brands: ["HP", "Canon", "Brother"],
    },
    inks: {
        slug: "inks",
        titleAr: "الأحبار ومستلزمات الطباعة",
        titleEn: "Ink & Toner Supplies",
        eyebrowAr: "لون يدوم وأداء يعتمد عليه",
        eyebrowEn: "Consistent color and dependable output",
        descriptionAr: "تشكيلة واسعة من أحبار الليزر وخراطيش الحبر للطابعات وآلات التصوير، مرتبة حسب العلامة ورقم المنتج لتسهيل الطلب.",
        descriptionEn: "A broad range of laser toner and ink cartridges, organized by brand and product code for easier ordering.",
        image: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=1600&h=900&fit=crop",
        brands: ["HP", "Canon", "Samsung", "Sharp", "Konica Minolta"],
    },
    copiers: {
        slug: "copiers",
        titleAr: "آلات التصوير",
        titleEn: "Photocopiers",
        eyebrowAr: "إنتاجية أعلى لفرق العمل",
        eyebrowEn: "Higher productivity for workgroups",
        descriptionAr: "أجهزة متعددة الوظائف للمكاتب ومراكز الطباعة، من الاستخدام المتوسط حتى بيئات الإنتاج ذات الأحمال الكبيرة.",
        descriptionEn: "Multifunction devices for offices and print centers, from medium workloads to high-volume production environments.",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&h=900&fit=crop",
        brands: ["Canon", "Konica Minolta"],
    },
    maintenance: {
        slug: "maintenance",
        titleAr: "الصيانة والدعم الفني",
        titleEn: "Maintenance & Technical Support",
        eyebrowAr: "استمرارية العمل تبدأ بصيانة موثوقة",
        eyebrowEn: "Business continuity starts with reliable service",
        descriptionAr: "صيانة شاملة للطابعات وآلات التصوير، تشمل تشخيص الأعطال والتنظيف الدوري والإصلاح وتوفير قطع الغيار.",
        descriptionEn: "Comprehensive printer and copier maintenance, including diagnostics, periodic cleaning, repairs and spare parts.",
        image: "https://images.unsplash.com/photo-1581092921461-7031e3f4dac6?w=1600&h=900&fit=crop",
        brands: [],
    },
};

export const printers = [
    {
        name: "HP Color Laser MFP 178nw",
        brand: "HP",
        specsAr: ["طباعة ونسخ ومسح ضوئي", "ليزر ملون", "18 صفحة/دقيقة أسود و4 ملون", "USB وEthernet وWi-Fi وWi-Fi Direct"],
        specsEn: ["Print, copy and scan", "Color laser", "18 ppm black and 4 ppm color", "USB, Ethernet, Wi-Fi and Wi-Fi Direct"],
    },
    {
        name: "HP Color Laser MFP 179fnw",
        brand: "HP",
        specsAr: ["طباعة ونسخ ومسح وفاكس", "ليزر ملون", "19 صفحة/دقيقة أسود و4 ملون", "AirPrint وMopria وHP Smart"],
        specsEn: ["Print, copy, scan and fax", "Color laser", "19 ppm black and 4 ppm color", "AirPrint, Mopria and HP Smart"],
    },
    {
        name: "Canon i-SENSYS MF651Cw",
        brand: "Canon",
        specsAr: ["طباعة ونسخ ومسح ضوئي", "18 صفحة/دقيقة A4", "دقة حتى 1200 × 1200 dpi", "زمن إحماء يقارب 13 ثانية"],
        specsEn: ["Print, copy and scan", "18 ppm A4", "Up to 1200 × 1200 dpi", "Approx. 13-second warm-up"],
    },
    {
        name: "Canon i-SENSYS LBP631Cw",
        brand: "Canon",
        specsAr: ["طباعة ليزر ملونة", "18 صفحة/دقيقة A4", "دقة حتى 1200 × 1200 dpi", "أول صفحة ملونة خلال 10.5 ثانية تقريبًا"],
        specsEn: ["Color laser printing", "18 ppm A4", "Up to 1200 × 1200 dpi", "First color page in approx. 10.5 seconds"],
    },
    {
        name: "Brother HL-L2365DW",
        brand: "Brother",
        specsAr: ["طباعة ليزر أحادية", "30 صفحة/دقيقة A4", "طباعة مزدوجة تلقائية", "دقة HQ1200 حتى 2400 × 600"],
        specsEn: ["Monochrome laser printing", "30 ppm A4", "Automatic duplex", "HQ1200 up to 2400 × 600"],
    },
    {
        name: "Canon i-SENSYS LBP6030",
        brand: "Canon",
        specsAr: ["طباعة ليزر أحادية", "18 صفحة/دقيقة A4", "دقة محسنة حتى 2400 × 600", "اتصال USB 2.0"],
        specsEn: ["Monochrome laser printing", "18 ppm A4", "Enhanced resolution up to 2400 × 600", "USB 2.0"],
    },
    {
        name: "Canon i-SENSYS LBP233dw",
        brand: "Canon",
        specsAr: ["33 صفحة/دقيقة أحادية", "طباعة مزدوجة تلقائية", "دقة حتى 1200 × 1200 dpi", "USB وEthernet وWi-Fi Direct"],
        specsEn: ["33 ppm monochrome", "Automatic duplex", "Up to 1200 × 1200 dpi", "USB, Ethernet and Wi-Fi Direct"],
    },
    {
        name: "Canon i-SENSYS LBP246dw",
        brand: "Canon",
        specsAr: ["40 صفحة/دقيقة أحادية", "33.6 صورة/دقيقة على الوجهين", "دقة حتى 1200 × 1200 dpi", "مناسبة لفرق العمل"],
        specsEn: ["40 ppm monochrome", "33.6 ipm duplex", "Up to 1200 × 1200 dpi", "Built for workgroups"],
    },
    {
        name: "HP Laser 107a",
        brand: "HP",
        specsAr: ["طباعة ليزر أحادية", "20 صفحة/دقيقة A4", "دقة حتى 1200 × 1200 dpi", "اتصال USB"],
        specsEn: ["Monochrome laser printing", "20 ppm A4", "Up to 1200 × 1200 dpi", "USB connectivity"],
    },
    {
        name: "HP Laser 107w",
        brand: "HP",
        specsAr: ["طباعة ليزر أحادية", "20 صفحة/دقيقة A4", "دقة حتى 1200 × 1200 dpi", "USB وWi-Fi وWi-Fi Direct"],
        specsEn: ["Monochrome laser printing", "20 ppm A4", "Up to 1200 × 1200 dpi", "USB, Wi-Fi and Wi-Fi Direct"],
    },
    {
        name: "HP LaserJet Pro MFP M426fdw",
        brand: "HP",
        specsAr: ["طباعة ونسخ ومسح وفاكس", "40 صفحة/دقيقة", "طباعة مزدوجة واتصال شبكي", "USB وGigabit Ethernet وWi-Fi Direct"],
        specsEn: ["Print, copy, scan and fax", "40 ppm", "Duplex and network printing", "USB, Gigabit Ethernet and Wi-Fi Direct"],
    },
    {
        name: "Canon imageRUNNER 1435i",
        brand: "Canon",
        specsAr: ["طباعة ونسخ ومسح وفاكس", "37 صفحة/دقيقة", "طباعة مزدوجة تلقائية", "AirPrint وMopria وCanon PRINT Business"],
        specsEn: ["Print, copy, scan and fax", "37 ppm", "Automatic duplex", "AirPrint, Mopria and Canon PRINT Business"],
    },
    {
        name: "HP LaserJet MFP 137fnw",
        brand: "HP",
        specsAr: ["طباعة ونسخ ومسح وفاكس", "20 صفحة/دقيقة أحادية", "دقة حتى 1200 × 1200 dpi", "دورة شهرية حتى 10,000 صفحة"],
        specsEn: ["Print, copy, scan and fax", "20 ppm monochrome", "Up to 1200 × 1200 dpi", "Monthly duty cycle up to 10,000 pages"],
    },
].map((product) => ({ ...product, image: printerImages[product.name] }));

export const inkFamilies = [
    {
        name: "HP Laser Toner",
        brand: "HP",
        codes: ["17A", "80A", "147A", "107A", "51A", "59A", "81A", "89A", "15A", "05A", "85A", "12A", "117A", "87A", "78A", "150A", "26A", "126A", "106A", "30A", "44A", "304A", "305A", "216A", "415A", "28A", "131A", "125A", "201A", "207A"],
    },
    {
        name: "HP Ink Cartridges",
        brand: "HP",
        codes: ["953XL", "121", "122", "123", "650", "652", "131", "141", "932XL", "933XL", "78", "711", "963XL", "912", "651", "950XL", "951XL", "305", "82"],
    },
    {
        name: "Canon Toner",
        brand: "Canon",
        codes: ["GPR-16", "GPR-7", "C-EXV33", "C-EXV14", "GPR-17", "GPR-19", "728", "C-EXV42", "C-EXV35", "057", "C-EXV36", "052", "703", "C-EXV60"],
    },
    {
        name: "Canon Ink Cartridges",
        brand: "Canon",
        codes: ["440", "441", "510", "511", "102", "450XL", "451"],
    },
    {
        name: "Samsung Toner",
        brand: "Samsung",
        codes: ["D-108S", "MLT-D105S", "MLT-D704S", "MLT-D203S", "MLT-D307L", "CLT-K404S", "CLT-K504S", "CLT-409S"],
    },
    {
        name: "Sharp Toner",
        brand: "Sharp",
        codes: ["MX-236FT", "AR-621FT", "AR-168FT", "MX-312FT"],
    },
    {
        name: "Konica Minolta Toner",
        brand: "Konica Minolta",
        codes: ["TN-511", "TN-114", "TN-601", "TN-116", "TN-310K", "TN-514K", "TN-512K", "TN-711K"],
    },
].map((product) => ({ ...product, image: inkImages[product.name] }));

export const copiers = [
    {
        name: "Canon imageRUNNER ADVANCE 8505",
        brand: "Canon",
        specsAr: ["105 صفحات/دقيقة أحادية", "دقة حتى 1200 × 1200 dpi", "شاشة لمس 10.1 بوصة", "أمان متقدم وتكامل سحابي"],
        specsEn: ["105 ppm monochrome", "Up to 1200 × 1200 dpi", "10.1-inch touchscreen", "Advanced security and cloud integration"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 8585",
        brand: "Canon",
        specsAr: ["85 صفحة/دقيقة أحادية", "سعة ورق حتى 7,700 ورقة", "خيارات تشطيب متعددة", "تكامل مع خدمات السحابة"],
        specsEn: ["85 ppm monochrome", "Paper capacity up to 7,700 sheets", "Multiple finishing options", "Cloud service integration"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 6575i",
        brand: "Canon",
        specsAr: ["75 صفحة/دقيقة أحادية", "سعة ورق حتى 4,200 ورقة", "دقة حتى 1200 × 1200 dpi", "تدبيس وثقب وطي وصناعة كتيبات"],
        specsEn: ["75 ppm monochrome", "Paper capacity up to 4,200 sheets", "Up to 1200 × 1200 dpi", "Stapling, punching, folding and booklet finishing"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 6555i",
        brand: "Canon",
        specsAr: ["55 صفحة/دقيقة أحادية", "طباعة ونسخ ومسح وإرسال وتخزين", "ذاكرة 3GB", "سعة ورق حتى 7,700 ورقة"],
        specsEn: ["55 ppm monochrome", "Print, copy, scan, send and store", "3 GB memory", "Paper capacity up to 7,700 sheets"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 6565i",
        brand: "Canon",
        specsAr: ["65 صفحة/دقيقة أحادية", "دعم ورق من A5 حتى A3", "شاشة لمس 10.1 بوصة", "قرص 250GB قابل للتوسعة"],
        specsEn: ["65 ppm monochrome", "Paper sizes from A5 to A3", "10.1-inch touchscreen", "Expandable 250 GB drive"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 8285",
        brand: "Canon",
        specsAr: ["85 صفحة/دقيقة أحادية", "سعة ورق حتى 7,700 ورقة", "شاشة لمس 8.4 بوصة", "مناسبة لمراكز الطباعة"],
        specsEn: ["85 ppm monochrome", "Paper capacity up to 7,700 sheets", "8.4-inch touchscreen", "Suited to print centers"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 8595i",
        brand: "Canon",
        specsAr: ["95 صفحة/دقيقة أحادية", "دعم ورق حتى A3+", "شاشة لمس 10.1 بوصة", "ميزات أمان متقدمة"],
        specsEn: ["95 ppm monochrome", "Paper sizes up to A3+", "10.1-inch touchscreen", "Advanced security features"],
    },
    {
        name: "Konica Minolta bizhub 458",
        brand: "Konica Minolta",
        specsAr: ["45 صفحة/دقيقة", "طباعة ونسخ ومسح وتخزين", "سعة ورق حتى 6,650 ورقة", "شاشة لمس 9 بوصات"],
        specsEn: ["45 ppm", "Print, copy, scan and store", "Paper capacity up to 6,650 sheets", "9-inch touchscreen"],
    },
    {
        name: "Konica Minolta bizhub 558",
        brand: "Konica Minolta",
        specsAr: ["55 صفحة/دقيقة", "دقة حتى 1200 × 1200 dpi", "مسح مزدوج حتى 160 صورة/دقيقة", "شاشة لمس 10.1 بوصة"],
        specsEn: ["55 ppm", "Up to 1200 × 1200 dpi", "Duplex scan up to 160 ipm", "10.1-inch touchscreen"],
    },
    {
        name: "Konica Minolta bizhub 658",
        brand: "Konica Minolta",
        specsAr: ["65 صفحة/دقيقة", "مسح مزدوج حتى 240 صورة/دقيقة", "سعة ورق حتى 6,650 ورقة", "يدعم أوزان ورق حتى 300 جم/م²"],
        specsEn: ["65 ppm", "Duplex scan up to 240 ipm", "Paper capacity up to 6,650 sheets", "Supports media up to 300 gsm"],
    },
    {
        name: "Canon imageRUNNER 7086",
        brand: "Canon",
        specsAr: ["نظام تصوير رقمي متعدد الوظائف", "طباعة ونسخ ومسح ضوئي", "دقة حتى 1200 × 1200 dpi", "مخصص للأحمال المكتبية الكبيرة"],
        specsEn: ["Digital multifunction imaging system", "Print, copy and scan", "Up to 1200 × 1200 dpi", "Built for large office workloads"],
    },
    {
        name: "Canon imageRUNNER 2535",
        brand: "Canon",
        specsAr: ["35 صفحة/دقيقة A4", "طباعة ونسخ ومسح ضوئي", "سعة ورق قياسية كبيرة قابلة للتوسعة", "دقة محسنة حتى 1200 × 1200 dpi"],
        specsEn: ["35 ppm A4", "Print, copy and scan", "Large expandable paper capacity", "Enhanced resolution up to 1200 × 1200 dpi"],
    },
    {
        name: "Canon imageRUNNER 2530",
        brand: "Canon",
        specsAr: ["30 صفحة/دقيقة A4", "مسح ضوئي ملون", "اتصال USB وEthernet", "درجا ورق 550 ورقة مع تغذية يدوية"],
        specsEn: ["30 ppm A4", "Color scanning", "USB and Ethernet", "Two 550-sheet trays plus bypass"],
    },
].map((product) => ({ ...product, image: copierImages[product.name] }));

export const maintenanceServices = [
    {
        titleAr: "تشخيص وإصلاح الأعطال",
        titleEn: "Diagnostics & Repair",
        descriptionAr: "فحص العطل وتحديد سببه وإصلاح الطابعات وآلات التصوير بمختلف فئاتها.",
        descriptionEn: "Diagnosing faults and repairing printers and copiers across different categories.",
    },
    {
        titleAr: "الصيانة الدورية والتنظيف",
        titleEn: "Preventive Maintenance",
        descriptionAr: "تنظيف المكونات وفحص الأجزاء المستهلكة للحفاظ على جودة الطباعة وتقليل التوقف.",
        descriptionEn: "Cleaning components and checking consumable parts to maintain print quality and reduce downtime.",
    },
    {
        titleAr: "قطع الغيار والمستهلكات",
        titleEn: "Spare Parts & Supplies",
        descriptionAr: "توفير قطع الغيار والمستهلكات المناسبة للجهاز وفق الموديل وحالة الاستخدام.",
        descriptionEn: "Supplying compatible spare parts and consumables based on device model and usage.",
    },
    {
        titleAr: "متابعة ما بعد الصيانة",
        titleEn: "Post-service Support",
        descriptionAr: "اختبار الجهاز بعد الإصلاح ومتابعة أدائه لضمان عودته للعمل بكفاءة.",
        descriptionEn: "Testing the device after repair and following up to ensure efficient operation.",
    },
];
