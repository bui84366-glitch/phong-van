window.PVFX = {
  "frame": [
    128,
    128
  ],
  "columns": 4,
  "rows": 3,
  "frames": 12,
  "clips": {
    "dam": {
      "label": "Đấm trúng",
      "group": "Thể thuật",
      "src": "sheets/dam.png",
      "durationMs": 200,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Điểm chạm",
      "note": "Tia ngắn. Chỉ phát khi nắm tay chạm đích."
    },
    "da": {
      "label": "Đá trúng",
      "group": "Thể thuật",
      "src": "sheets/da.png",
      "durationMs": 270,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Điểm chạm",
      "note": "Vòng cung hất lên theo hướng đá."
    },
    "va-dap": {
      "label": "Va đập mạnh",
      "group": "Thể thuật",
      "src": "sheets/va-dap.png",
      "durationMs": 320,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Điểm chạm",
      "note": "Dùng cho lực đánh mạnh đã xác nhận, không tự tính đòn thứ ba."
    },
    "vet-lao": {
      "label": "Vệt né",
      "group": "Thể thuật",
      "src": "sheets/vet-lao.png",
      "durationMs": 260,
      "loop": false,
      "anchor": [
        111,
        64
      ],
      "at": "Sau lưng",
      "note": "Theo sự kiện luot. Không kéo dài thời gian né."
    },
    "bui": {
      "label": "Bụi tiếp đất",
      "group": "Thể thuật",
      "src": "sheets/bui.png",
      "durationMs": 350,
      "loop": false,
      "anchor": [
        64,
        97
      ],
      "at": "Dưới chân",
      "note": "Đặt ở chỗ tiếp đất. Giảm số lần phát khi chạy."
    },
    "the-do": {
      "label": "Đỡ đòn",
      "group": "Thể thuật",
      "src": "sheets/the-do.png",
      "durationMs": 260,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Trước người",
      "note": "Chỉ hiện khi đỡ thành công."
    },
    "giu-la": {
      "label": "Giữ lá",
      "group": "Học viện",
      "src": "sheets/giu-la.png",
      "durationMs": 960,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa trán",
      "note": "Bài tập tập trung. Không hiện kết quả hệ."
    },
    "go-vo": {
      "label": "Mộc nhân vỡ",
      "group": "Học viện",
      "src": "sheets/go-vo.png",
      "durationMs": 460,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Điểm chạm",
      "note": "Thớ gỗ và mảnh vỡ rơi theo quỹ đạo."
    },
    "trung-bia": {
      "label": "Kunai trúng bia",
      "group": "Học viện",
      "src": "sheets/trung-bia.png",
      "durationMs": 190,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Điểm chạm",
      "note": "Dấu ghim tại điểm tiếp xúc, không vẽ thêm phi tiêu."
    },
    "khoi-guc": {
      "label": "Tan trong khói",
      "group": "Học viện",
      "src": "sheets/khoi-guc.png",
      "durationMs": 640,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa thân",
      "note": "Khói bay lên khi gục, không có máu."
    },
    "ket-an": {
      "label": "Kết ấn",
      "group": "Học viện",
      "src": "sheets/ket-an.png",
      "durationMs": 400,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa hai tay",
      "note": "Co giãn với thời gian kết ấn thực. Hủy ngay khi bị ngắt."
    },
    "an-vo": {
      "label": "Ngắt ấn",
      "group": "Học viện",
      "src": "sheets/an-vo.png",
      "durationMs": 240,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa hai tay",
      "note": "Dấu đứt đoạn, không sinh đòn hoặc báo trúng."
    },
    "phan-than": {
      "label": "Phân thân",
      "group": "Học viện",
      "src": "sheets/phan-than.png",
      "durationMs": 450,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Hai bên thân",
      "note": "Hai vệt hé mở. Ảo ảnh do cảnh đặt, không phát va đập."
    },
    "bien-than": {
      "label": "Biến thân",
      "group": "Học viện",
      "src": "sheets/bien-than.png",
      "durationMs": 500,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa thân",
      "note": "Màn khói xoáy. Đổi hình khi cảnh xác nhận."
    },
    "the-than": {
      "label": "Thế thân",
      "group": "Học viện",
      "src": "sheets/the-than.png",
      "durationMs": 540,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Vị trí cũ",
      "note": "Hiện khúc gỗ ở chỗ rời đi. Thời gian này không phải cửa sổ né."
    },
    "bao-xoay": {
      "label": "Mộc nhân báo xoay",
      "group": "Báo đòn",
      "src": "sheets/bao-xoay.png",
      "durationMs": 700,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Trên mộc nhân",
      "note": "Hai đầu tên xoay. Hủy khi mục tiêu ngừng báo."
    },
    "bao-chem": {
      "label": "Báo chém gần",
      "group": "Báo đòn",
      "src": "sheets/bao-chem.png",
      "durationMs": 600,
      "loop": false,
      "anchor": [
        25,
        66
      ],
      "at": "Trước trùm",
      "note": "Theo hướng nhìn. Mốc sát thương do sự kiện vung quyết định."
    },
    "bao-lao": {
      "label": "Báo lao tới",
      "group": "Báo đòn",
      "src": "sheets/bao-lao.png",
      "durationMs": 750,
      "loop": false,
      "anchor": [
        10,
        64
      ],
      "at": "Chân trùm",
      "note": "Hướng lao, không kéo vệt qua tường hay mép nền."
    },
    "bao-nhay": {
      "label": "Báo chỗ giáng",
      "group": "Báo đòn",
      "src": "sheets/bao-nhay.png",
      "durationMs": 850,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm đích đến",
      "note": "Đường tròn bán kính 52 px. Giữ khung cuối khi đang bay."
    },
    "bao-nem": {
      "label": "Báo ném ba hướng",
      "group": "Báo đòn",
      "src": "sheets/bao-nem.png",
      "durationMs": 600,
      "loop": false,
      "anchor": [
        10,
        64
      ],
      "at": "Gốc đạn",
      "note": "Xoay theo hướng ngắm. Hai tia ngoài lệch 0,22 radian."
    },
    "bao-chung": {
      "label": "Dấu báo nguy hiểm",
      "group": "Báo đòn",
      "src": "sheets/bao-chung.png",
      "durationMs": 550,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu đối thủ",
      "note": "Giữ cả khi giảm hiệu ứng. Lấy thời gian từ luật của từng loài."
    },
    "tt-chay": {
      "label": "Cháy",
      "group": "Trạng thái",
      "src": "sheets/tt-chay.png",
      "durationMs": 840,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Lửa bốc lên, tàn lửa tách khỏi ngọn."
    },
    "tt-cham": {
      "label": "Chậm",
      "group": "Trạng thái",
      "src": "sheets/tt-cham.png",
      "durationMs": 1440,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Cát chảy qua eo đồng hồ, báo di chuyển chậm."
    },
    "tt-te": {
      "label": "Tê",
      "group": "Trạng thái",
      "src": "sheets/tt-te.png",
      "durationMs": 720,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Tia sét gãy khúc với hai nhánh điện nhỏ."
    },
    "tt-troi": {
      "label": "Trói",
      "group": "Trạng thái",
      "src": "sheets/tt-troi.png",
      "durationMs": 1080,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Hai sợi dây siết chéo, nút thắt ở giữa."
    },
    "tt-choang": {
      "label": "Choáng",
      "group": "Trạng thái",
      "src": "sheets/tt-choang.png",
      "durationMs": 1080,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Ba sao vàng xoay thành vành quanh đầu."
    },
    "tt-doc": {
      "label": "Độc",
      "group": "Trạng thái",
      "src": "sheets/tt-doc.png",
      "durationMs": 1200,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Đầu lâu tím và bọt độc nổi lên hai bên."
    },
    "tt-mu": {
      "label": "Mù",
      "group": "Trạng thái",
      "src": "sheets/tt-mu.png",
      "durationMs": 1120,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Mắt bị gạch chéo, đường chéo luôn còn khi giảm hiệu ứng."
    },
    "tt-hat": {
      "label": "Hất văng",
      "group": "Trạng thái",
      "src": "sheets/tt-hat.png",
      "durationMs": 360,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Hai mũi tên theo hướng hất. Lật khi bị hất sang trái."
    },
    "tt-hut": {
      "label": "Hút chakra",
      "group": "Trạng thái",
      "src": "sheets/tt-hut.png",
      "durationMs": 960,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Các đốm chakra màu lam bị kéo vào miệng hút tím."
    },
    "tt-ao": {
      "label": "Rối trí",
      "group": "Trạng thái",
      "src": "sheets/tt-ao.png",
      "durationMs": 1140,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Vòng xoắn hồng đảo hướng nhìn, hai đốm sáng chạy ngoài mép."
    },
    "tt-lun": {
      "label": "Lún",
      "group": "Trạng thái",
      "src": "sheets/tt-lun.png",
      "durationMs": 1200,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên đầu",
      "note": "Mũi tên hướng xuống, đất nứt và bùn dâng quanh chân."
    },
    "hoa-cau": {
      "label": "Hỏa · Khối bay",
      "group": "Hỏa Độn",
      "src": "sheets/hoa-cau.png",
      "durationMs": 480,
      "loop": true,
      "anchor": [
        82,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Đầu tròn nặng, đuôi lửa cuốn lên."
    },
    "hoa-duong": {
      "label": "Hỏa · Đường phóng",
      "group": "Hỏa Độn",
      "src": "sheets/hoa-duong.png",
      "durationMs": 360,
      "loop": false,
      "anchor": [
        10,
        64
      ],
      "at": "Gốc luồng",
      "note": "Dòng lửa gấp khúc, đầu tiến theo luồng."
    },
    "hoa-vung": {
      "label": "Hỏa · Vùng tác động",
      "group": "Hỏa Độn",
      "src": "sheets/hoa-vung.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Tâm mặt nền",
      "note": "Lửa bám đất rồi lan hai bên."
    },
    "phong-cau": {
      "label": "Phong · Khối bay",
      "group": "Phong Độn",
      "src": "sheets/phong-cau.png",
      "durationMs": 480,
      "loop": true,
      "anchor": [
        82,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Vành gió rỗng, lá cuốn quanh mép."
    },
    "phong-duong": {
      "label": "Phong · Đường phóng",
      "group": "Phong Độn",
      "src": "sheets/phong-duong.png",
      "durationMs": 360,
      "loop": false,
      "anchor": [
        10,
        64
      ],
      "at": "Gốc luồng",
      "note": "Cánh gió cắt theo hướng nhìn."
    },
    "phong-vung": {
      "label": "Phong · Vùng tác động",
      "group": "Phong Độn",
      "src": "sheets/phong-vung.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Tâm mặt nền",
      "note": "Lốc cuốn lá từ đất lên cao."
    },
    "loi-cau": {
      "label": "Lôi · Khối bay",
      "group": "Lôi Độn",
      "src": "sheets/loi-cau.png",
      "durationMs": 480,
      "loop": true,
      "anchor": [
        82,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Tâm điện đan nhánh vàng, viền tím."
    },
    "loi-duong": {
      "label": "Lôi · Đường phóng",
      "group": "Lôi Độn",
      "src": "sheets/loi-duong.png",
      "durationMs": 360,
      "loop": false,
      "anchor": [
        10,
        64
      ],
      "at": "Gốc luồng",
      "note": "Nhánh chính gãy góc, tách hai nhánh nhỏ."
    },
    "loi-vung": {
      "label": "Lôi · Vùng tác động",
      "group": "Lôi Độn",
      "src": "sheets/loi-vung.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Tâm mặt nền",
      "note": "Điện đánh xuống rồi phân nhánh sát đất."
    },
    "tho-cau": {
      "label": "Thổ · Khối bay",
      "group": "Thổ Độn",
      "src": "sheets/tho-cau.png",
      "durationMs": 480,
      "loop": true,
      "anchor": [
        82,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Khối đá có mặt vát, vụn nhỏ theo sau."
    },
    "tho-duong": {
      "label": "Thổ · Đường phóng",
      "group": "Thổ Độn",
      "src": "sheets/tho-duong.png",
      "durationMs": 360,
      "loop": false,
      "anchor": [
        10,
        64
      ],
      "at": "Gốc luồng",
      "note": "Các phiến lần lượt trồi dọc mặt đất."
    },
    "tho-vung": {
      "label": "Thổ · Vùng tác động",
      "group": "Thổ Độn",
      "src": "sheets/tho-vung.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Tâm mặt nền",
      "note": "Ba mũi đá trồi nặng, mảnh vụn văng rồi rơi."
    },
    "thuy-cau": {
      "label": "Thủy · Khối bay",
      "group": "Thủy Độn",
      "src": "sheets/thuy-cau.png",
      "durationMs": 480,
      "loop": true,
      "anchor": [
        82,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Màng nước quay quanh tâm, hạt tách thành giọt."
    },
    "thuy-duong": {
      "label": "Thủy · Đường phóng",
      "group": "Thủy Độn",
      "src": "sheets/thuy-duong.png",
      "durationMs": 360,
      "loop": false,
      "anchor": [
        10,
        64
      ],
      "at": "Gốc luồng",
      "note": "Sóng cuộn về trước với lớp bọt mỏng."
    },
    "thuy-vung": {
      "label": "Thủy · Vùng tác động",
      "group": "Thủy Độn",
      "src": "sheets/thuy-vung.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Tâm mặt nền",
      "note": "Hai ngọn sóng dâng lệch nhau rồi đổ xuống."
    },
    "nuoc-ban": {
      "label": "Bọt chạm nước",
      "group": "Di chuyển",
      "src": "sheets/nuoc-ban.png",
      "durationMs": 430,
      "loop": false,
      "anchor": [
        64,
        98
      ],
      "at": "Dưới chân",
      "note": "Khi có sự kiện tom. Không lặp mỗi khung."
    },
    "gon-nuoc": {
      "label": "Gợn dưới chân",
      "group": "Di chuyển",
      "src": "sheets/gon-nuoc.png",
      "durationMs": 510,
      "loop": false,
      "anchor": [
        64,
        80
      ],
      "at": "Dưới chân",
      "note": "Một lần mỗi bước khi đang chạy trên nước."
    },
    "tu-tay": {
      "label": "Tụ trong lòng tay",
      "group": "Chakra",
      "src": "sheets/tu-tay.png",
      "durationMs": 720,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Hai tay",
      "note": "Các đốm hút vào tâm. Dừng ngay khi nhả hoặc bị ngắt."
    },
    "toa-than": {
      "label": "Chakra tỏa thân",
      "group": "Chakra",
      "src": "sheets/toa-than.png",
      "durationMs": 840,
      "loop": true,
      "anchor": [
        64,
        66
      ],
      "at": "Giữa thân",
      "note": "Đặt sau người để không che mặt hoặc động tác kết ấn."
    },
    "don-chan": {
      "label": "Chakra bám chân",
      "group": "Chakra",
      "src": "sheets/don-chan.png",
      "durationMs": 540,
      "loop": true,
      "anchor": [
        64,
        89
      ],
      "at": "Dưới chân",
      "note": "Xoay theo mặt tựa khi leo. Gỡ khi rời chỗ bám."
    },
    "giai-phong": {
      "label": "Giải phóng",
      "group": "Chakra",
      "src": "sheets/giai-phong.png",
      "durationMs": 320,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm thi triển",
      "note": "Vành tách khỏi người khi xả. Không coi là đòn trúng."
    },
    "meo": {
      "label": "Sóng ảo giác",
      "group": "Ảo thuật",
      "src": "sheets/meo.png",
      "durationMs": 840,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa thân",
      "note": "Gợn lệch pha trong vùng hẹp. Không làm rung camera."
    },
    "bong-doi": {
      "label": "Bóng đôi",
      "group": "Ảo thuật",
      "src": "sheets/bong-doi.png",
      "durationMs": 760,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa thân",
      "note": "Hai bóng lệch nhau. Không tạo thêm mục tiêu."
    },
    "dau-me": {
      "label": "Dấu mê",
      "group": "Ảo thuật",
      "src": "sheets/dau-me.png",
      "durationMs": 960,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trước mục tiêu",
      "note": "Đồng tử khép lại, cánh hoa xoay chậm."
    },
    "hoi": {
      "label": "Hồi phục",
      "group": "Y thuật",
      "src": "sheets/hoi.png",
      "durationMs": 720,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa thân",
      "note": "Lá và dấu cộng hướng lên, chỉ hiện trên người được chữa."
    },
    "giai": {
      "label": "Giải trạng thái",
      "group": "Y thuật",
      "src": "sheets/giai.png",
      "durationMs": 480,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người được giải",
      "note": "Hai nửa khóa tách ra, ánh xanh quét lên."
    },
    "tran": {
      "label": "Trận ấn",
      "group": "Phong ấn",
      "src": "sheets/tran.png",
      "durationMs": 1440,
      "loop": true,
      "anchor": [
        64,
        82
      ],
      "at": "Dưới chân",
      "note": "Vẽ dưới lớp người. Giữ tâm theo vị trí trận đã xác nhận."
    },
    "troi": {
      "label": "Dây trói",
      "group": "Phong ấn",
      "src": "sheets/troi.png",
      "durationMs": 520,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Giữa mục tiêu",
      "note": "Dây thắt dần, sau đó giữ dấu Trói trên đầu nếu trúng."
    },
    "khoa": {
      "label": "Khóa chakra",
      "group": "Phong ấn",
      "src": "sheets/khoa.png",
      "durationMs": 560,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Cánh khóa khép kín, không tự đặt trạng thái mới."
    },
    "trieu-hoi": {
      "label": "Gọi thú",
      "group": "Triệu hồi",
      "src": "sheets/trieu-hoi.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        90
      ],
      "at": "Dưới chân thú",
      "note": "Tách dấu gọi khỏi hình thú. Chỉ hiện khi đã được phép triệu hồi."
    },
    "doc": {
      "label": "Vũng độc",
      "group": "Địa hình",
      "src": "sheets/doc.png",
      "durationMs": 1080,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân",
      "note": "Viền sáng bán kính 52 px. Dùng tỉ lệ 78/52 theo vung-doc."
    },
    "khien": {
      "label": "Khiên phía trước",
      "group": "Địa hình",
      "src": "sheets/khien.png",
      "durationMs": 920,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trước người",
      "note": "Chỉ mặt có khiên. Lật theo hướng đang đỡ."
    },
    "khien-cat": {
      "label": "Khiên cát",
      "group": "Vật liệu",
      "src": "sheets/khien-cat.png",
      "durationMs": 1080,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trước người",
      "note": "Mặt cong và hạt rơi. Lật về phía cần đỡ."
    },
    "vo-da": {
      "label": "Vỏ đá",
      "group": "Vật liệu",
      "src": "sheets/vo-da.png",
      "durationMs": 1200,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Thân người",
      "note": "Hai lớp vảy đá ôm vai và tay. Khoảng giữa dành cho nhân vật."
    },
    "guong-bang": {
      "label": "Gương băng",
      "group": "Vật liệu",
      "src": "sheets/guong-bang.png",
      "durationMs": 1440,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Bốn tinh thể cạnh vát, tâm trống. Phản quang lần lượt, không chớp toàn màn."
    },
    "nguc-nuoc": {
      "label": "Ngục nước",
      "group": "Vật liệu",
      "src": "sheets/nguc-nuoc.png",
      "durationMs": 1100,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Khối tròn bao ngoài, bọt nổi trong màng. Dừng ngay khi thoát."
    },
    "cau-bo": {
      "label": "Cầu bọ",
      "group": "Vật liệu",
      "src": "sheets/cau-bo.png",
      "durationMs": 1320,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Bọ có cánh bay ngược chiều trên hai vòng, chừa khoảng giữa để nhận ra đích."
    },
    "xich-phong": {
      "label": "Xích phong ấn",
      "group": "Vật liệu",
      "src": "sheets/xich-phong.png",
      "durationMs": 570,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Mắt xích thu dần từ hai phía, móc vàng chốt lại ở tâm."
    },
    "cau-xoay": {
      "label": "Cầu xoáy",
      "group": "Dấu thuật",
      "src": "sheets/cau-xoay.png",
      "durationMs": 640,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Lòng bàn tay",
      "note": "Hai vòng xoay chéo, lõi và dải ngoài ngược chiều. Dừng khi xả hoặc hủy."
    },
    "cau-xoay-lon": {
      "label": "Cầu xoáy lớn",
      "group": "Dấu thuật",
      "src": "sheets/cau-xoay-lon.png",
      "durationMs": 980,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Lòng bàn tay",
      "note": "Hai vòng xoay chéo, lõi và dải ngoài ngược chiều. Dừng khi xả hoặc hủy."
    },
    "ngan-chim": {
      "label": "Tia điện tụ tay",
      "group": "Dấu thuật",
      "src": "sheets/ngan-chim.png",
      "durationMs": 540,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Lòng bàn tay",
      "note": "Tua điện xuất phát từ tay. Tia ngang dài nhất hướng về phía ra đòn."
    },
    "ao-set": {
      "label": "Giáp điện",
      "group": "Dấu thuật",
      "src": "sheets/ao-set.png",
      "durationMs": 970,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Thân người",
      "note": "Hai đường gấp ở vai và tia ngắn từ khuỷu. Chừa vùng đầu và bàn chân."
    },
    "truyen-chakra": {
      "label": "Truyền chakra",
      "group": "Dấu thuật",
      "src": "sheets/truyen-chakra.png",
      "durationMs": 870,
      "loop": true,
      "anchor": [
        12,
        64
      ],
      "at": "Tay người truyền",
      "note": "Đặt đầu trái ở tay người truyền. Xoay tới tay nhận, dừng ngay khi ngắt liên kết."
    },
    "kim-nuoc": {
      "label": "Nghìn kim nước",
      "group": "Dấu thuật",
      "src": "sheets/kim-nuoc.png",
      "durationMs": 630,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Dải kim nước thu về tâm. Tiếng chạm chỉ đến từ kết quả trúng đích."
    },
    "den-gio": {
      "label": "Hai ngọn đèn",
      "group": "Hành trình",
      "src": "sheets/den-gio.png",
      "durationMs": 1440,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Trên giá đèn",
      "note": "Hai đèn đỏ cho ba học viên. Chỉ hiện trạng thái cả hai còn sáng."
    },
    "cuon-viec": {
      "label": "Nhận cuộn giấy",
      "group": "Hành trình",
      "src": "sheets/cuon-viec.png",
      "durationMs": 770,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Trên vật nhặt",
      "note": "Dây đỏ còn buộc. Dùng một lần khi đã nhận cuộn."
    },
    "lot-xac": {
      "label": "Lột xác",
      "group": "Hành trình",
      "src": "sheets/lot-xac.png",
      "durationMs": 860,
      "loop": false,
      "anchor": [
        64,
        103
      ],
      "at": "Chân đối thủ",
      "note": "Hai mảnh vảy rỗng mở ra. Không dùng dấu gục hoặc khúc gỗ."
    },
    "vong-che": {
      "label": "Vòng che cả tổ",
      "group": "Hành trình",
      "src": "sheets/vong-che.png",
      "durationMs": 1320,
      "loop": true,
      "anchor": [
        64,
        78
      ],
      "at": "Tâm vùng an toàn",
      "note": "Đường bao kín và bốn dấu hướng vào trong. Khi ghép, khớp với vùng che thực tế."
    },
    "manh-bang": {
      "label": "Băng nứt vỡ",
      "group": "Hành trình",
      "src": "sheets/manh-bang.png",
      "durationMs": 570,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Chỗ băng vỡ",
      "note": "Mảnh góc cạnh bay ra rồi rơi. Khác dấu gương băng quanh nhân vật."
    },
    "mai-da": {
      "label": "Đòn bật khỏi mai",
      "group": "Hành trình",
      "src": "sheets/mai-da.png",
      "durationMs": 490,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Điểm va trên mai",
      "note": "Vảy lục giác liền mạch. Dùng khi đòn bật ra, không có sát thương."
    },
    "den-cam": {
      "label": "Đèn cầm tay",
      "group": "Hành trình",
      "src": "sheets/den-cam.png",
      "durationMs": 1440,
      "loop": true,
      "anchor": [
        64,
        19
      ],
      "at": "Tay cầm",
      "note": "Một đèn còn sáng."
    },
    "den-tat": {
      "label": "Đèn đã tắt",
      "group": "Hành trình",
      "src": "sheets/den-tat.png",
      "durationMs": 1440,
      "loop": true,
      "anchor": [
        64,
        19
      ],
      "at": "Tay cầm",
      "note": "Mất sao sáng, còn vạch ngang trên giấy."
    },
    "den-gio-tat": {
      "label": "Gió thổi tắt đèn",
      "group": "Hành trình",
      "src": "sheets/den-gio-tat.png",
      "durationMs": 720,
      "loop": false,
      "anchor": [
        64,
        19
      ],
      "at": "Tay cầm",
      "note": "Chỉ phát khi xác nhận tắt, sau đó chuyển sang den-tat."
    },
    "r-don-chakra": {
      "label": "Dồn Chakra",
      "group": "Thuật riêng",
      "src": "sheets/r-don-chakra.png",
      "durationMs": 450,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Vệt sáng men từ cổ tay tới lòng bàn tay rồi thu lại thành một đốm nhỏ."
    },
    "r-giai": {
      "label": "Giải",
      "group": "Thuật riêng",
      "src": "sheets/r-giai.png",
      "durationMs": 480,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Trán",
      "note": "Vòng sáng xòe từ trán ra ngoài, đường xoắn mờ đứt thành những đoạn ngắn."
    },
    "r-trieu-hoi-cho": {
      "label": "Triệu Hồi · Chó",
      "group": "Thuật riêng",
      "src": "sheets/r-trieu-hoi-cho.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân thú",
      "note": "Dấu chân từng loài in giữa vòng khói, chừa khoảng trống cho thú xuất hiện."
    },
    "r-trieu-hoi-meo": {
      "label": "Triệu Hồi · Mèo",
      "group": "Thuật riêng",
      "src": "sheets/r-trieu-hoi-meo.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân thú",
      "note": "Dấu chân từng loài in giữa vòng khói, chừa khoảng trống cho thú xuất hiện."
    },
    "r-trieu-hoi-ran": {
      "label": "Triệu Hồi · Rắn",
      "group": "Thuật riêng",
      "src": "sheets/r-trieu-hoi-ran.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân thú",
      "note": "Dấu chân từng loài in giữa vòng khói, chừa khoảng trống cho thú xuất hiện."
    },
    "r-trieu-hoi-sen": {
      "label": "Triệu Hồi · Sên",
      "group": "Thuật riêng",
      "src": "sheets/r-trieu-hoi-sen.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân thú",
      "note": "Dấu chân từng loài in giữa vòng khói, chừa khoảng trống cho thú xuất hiện."
    },
    "r-trieu-hoi-rua": {
      "label": "Triệu Hồi · Rùa",
      "group": "Thuật riêng",
      "src": "sheets/r-trieu-hoi-rua.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân thú",
      "note": "Dấu chân từng loài in giữa vòng khói, chừa khoảng trống cho thú xuất hiện."
    },
    "r-trieu-hoi-dieu": {
      "label": "Triệu Hồi · Diều",
      "group": "Thuật riêng",
      "src": "sheets/r-trieu-hoi-dieu.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân thú",
      "note": "Dấu chân từng loài in giữa vòng khói, chừa khoảng trống cho thú xuất hiện."
    },
    "r-trieu-hoi-coc": {
      "label": "Triệu Hồi · Cóc",
      "group": "Thuật riêng",
      "src": "sheets/r-trieu-hoi-coc.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân thú",
      "note": "Dấu chân từng loài in giữa vòng khói, chừa khoảng trống cho thú xuất hiện."
    },
    "r-trieu-hoi-khi": {
      "label": "Triệu Hồi · Khỉ",
      "group": "Thuật riêng",
      "src": "sheets/r-trieu-hoi-khi.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Dưới chân thú",
      "note": "Dấu chân từng loài in giữa vòng khói, chừa khoảng trống cho thú xuất hiện."
    },
    "r-chay-cay": {
      "label": "Chạy Trên Cây",
      "group": "Thuật riêng",
      "src": "sheets/r-chay-cay.png",
      "durationMs": 420,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Đế giày",
      "note": "Vệt ngắn bám đế giày, rơi vụn vỏ cây theo chiều trọng lực khi rời điểm tựa."
    },
    "r-thuan-than": {
      "label": "Thuấn Thân",
      "group": "Thuật riêng",
      "src": "sheets/r-thuan-than.png",
      "durationMs": 260,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Bóng xiên đứt quãng nối hai vị trí, cuối đường còn vài vệt thẳng ngắn."
    },
    "r-buoc-coi": {
      "label": "Bước Qua Cõi",
      "group": "Thuật riêng",
      "src": "sheets/r-buoc-coi.png",
      "durationMs": 460,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Hai đầu dịch chuyển",
      "note": "Hai khe dọc thu hẹp ở nơi đi và mở ra ở nơi đến, không có đường nối."
    },
    "r-loc-la": {
      "label": "Gió Lốc Lá",
      "group": "Thuật riêng",
      "src": "sheets/r-loc-la.png",
      "durationMs": 430,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Mắt cá",
      "note": "Cung quét thấp sát mắt cá kéo theo lá xoáy, cuối cung hất lên."
    },
    "r-nhap-tran": {
      "label": "Đá Bay Nhập Trận",
      "group": "Thuật riêng",
      "src": "sheets/r-nhap-tran.png",
      "durationMs": 330,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Vệt gót chân xiên từ trên xuống, đầu vệt hẹp như mũi tên."
    },
    "r-su-tu": {
      "label": "Sư Tử Liên Đòn",
      "group": "Thuật riêng",
      "src": "sheets/r-su-tu.png",
      "durationMs": 560,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Vệt đấm ngắn xen vệt đá dài thành đường gấp khúc từ dưới lên."
    },
    "r-sen-dau": {
      "label": "Hoa Sen Trước",
      "group": "Thuật riêng",
      "src": "sheets/r-sen-dau.png",
      "durationMs": 660,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Dải băng trắng quấn thành nụ sen rồi bung cánh quanh điểm tiếp đất."
    },
    "r-loc-manh": {
      "label": "Gió Lốc Mạnh",
      "group": "Thuật riêng",
      "src": "sheets/r-loc-manh.png",
      "durationMs": 440,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Chân",
      "note": "Vòng quét tròn sát mặt đất, hai rìa bụi tách thành cánh quạt."
    },
    "r-sen-nguoc": {
      "label": "Hoa Sen Ngược",
      "group": "Thuật riêng",
      "src": "sheets/r-sen-nguoc.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Dải xoắn nhọn chúc xuống, vệt dọc bật ngược lên sau va đập."
    },
    "r-cong-sang": {
      "label": "Công Buổi Sớm",
      "group": "Thuật riêng",
      "src": "sheets/r-cong-sang.png",
      "durationMs": 540,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Những tia ngắn xếp hình đuôi công, ngọn sáng vỡ thành tàn lửa."
    },
    "r-ho-trua": {
      "label": "Hổ Ban Trưa",
      "group": "Thuật riêng",
      "src": "sheets/r-ho-trua.png",
      "durationMs": 490,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Luồng áp lực trắng rỗng giữa, hai cạnh khép như hàm hổ khi tới đích."
    },
    "r-rong-dem": {
      "label": "Rồng Đêm Đỏ",
      "group": "Thuật riêng",
      "src": "sheets/r-rong-dem.png",
      "durationMs": 540,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Vệt đỏ thẫm bện như sống rồng dọc cú lao, đầu mũi tách thành hai sừng."
    },
    "r-phi-tieu": {
      "label": "Ném Phi Tiêu",
      "group": "Thuật riêng",
      "src": "sheets/r-phi-tieu.png",
      "durationMs": 400,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Cánh xoay để lại các nét vòng cung đứt quãng, tâm kim loại giữ rõ."
    },
    "r-kunai": {
      "label": "Ném Kunai",
      "group": "Thuật riêng",
      "src": "sheets/r-kunai.png",
      "durationMs": 390,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Mũi nhọn giữ thẳng theo hướng bay, vòng cán kéo vệt bạc mảnh ở đuôi."
    },
    "r-bua-no": {
      "label": "Bùa Nổ",
      "group": "Thuật riêng",
      "src": "sheets/r-bua-no.png",
      "durationMs": 560,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Mảnh giấy có dấu vuông co lại ở tâm vụ nổ, mép giấy hóa thành tàn đen."
    },
    "r-coi-xay": {
      "label": "Ba Lưỡi Cối Xay Gió",
      "group": "Thuật riêng",
      "src": "sheets/r-coi-xay.png",
      "durationMs": 640,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Ba lưỡi cong xoay chung một trục, đường dây mảnh bắt sáng dọc đường đi."
    },
    "r-day-thep": {
      "label": "Bẫy Dây Thép",
      "group": "Thuật riêng",
      "src": "sheets/r-day-thep.png",
      "durationMs": 480,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Các sợi thép mảnh bắt chéo, lóe trắng riêng tại nút thắt."
    },
    "r-song-long": {
      "label": "Song Long Thăng Thiên",
      "group": "Thuật riêng",
      "src": "sheets/r-song-long.png",
      "durationMs": 750,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Hai dải nhẫn cụ uốn xoắn đối chiều, bóng vũ khí tách theo hình quạt."
    },
    "r-phi-tieu-bong": {
      "label": "Phi Tiêu Phân Bóng",
      "group": "Thuật riêng",
      "src": "sheets/r-phi-tieu-bong.png",
      "durationMs": 560,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Bóng các cánh kim loại tách từ hình chính, vệt sau mảnh và nhạt dần."
    },
    "r-trang-khuyet-vu": {
      "label": "Điệu Vũ Trăng Khuyết",
      "group": "Thuật riêng",
      "src": "sheets/r-trang-khuyet-vu.png",
      "durationMs": 530,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Bóng lưỡi kiếm thành những cung trăng lệch pha hội tụ một điểm."
    },
    "r-cau-lua": {
      "label": "Cầu Lửa",
      "group": "Thuật riêng",
      "src": "sheets/r-cau-lua.png",
      "durationMs": 570,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Khối cầu tròn nặng, tâm vàng trắng, đuôi lửa ngắn bốc ngược lên."
    },
    "r-hoa-lua": {
      "label": "Hoa Lửa",
      "group": "Thuật riêng",
      "src": "sheets/r-hoa-lua.png",
      "durationMs": 520,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Những đốm lửa nhỏ xòe thành cánh hoa quanh quỹ đạo chính rồi tàn riêng."
    },
    "r-rong-lua": {
      "label": "Rồng Lửa",
      "group": "Thuật riêng",
      "src": "sheets/r-rong-lua.png",
      "durationMs": 730,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Đầu lửa có hàm há, thân uốn thành chữ S và vảy lửa tách khỏi đuôi."
    },
    "r-tro-no": {
      "label": "Tro Nổ",
      "group": "Thuật riêng",
      "src": "sheets/r-tro-no.png",
      "durationMs": 690,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Cụm tro tối tụ lại, ánh than nứt từ giữa rồi bung thành hạt đỏ."
    },
    "r-bien-lua": {
      "label": "Biển Lửa",
      "group": "Thuật riêng",
      "src": "sheets/r-bien-lua.png",
      "durationMs": 790,
      "loop": true,
      "anchor": [
        64,
        92
      ],
      "at": "Mặt đất",
      "note": "Sóng lửa bò sát nền, các ngọn lửa cao thấp xen kẽ theo mép sóng."
    },
    "r-gio-lon": {
      "label": "Gió Lớn",
      "group": "Thuật riêng",
      "src": "sheets/r-gio-lon.png",
      "durationMs": 470,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Dải gió ngang rộng, hai mép cuộn ngược, lá và bụi bị kéo dọc theo luồng."
    },
    "r-chuong-gio": {
      "label": "Chưởng Gió",
      "group": "Thuật riêng",
      "src": "sheets/r-chuong-gio.png",
      "durationMs": 410,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Nếp gió dẹt hình lòng bàn tay với các gợn đồng tâm nở về trước."
    },
    "r-dan-gio": {
      "label": "Đạn Gió",
      "group": "Thuật riêng",
      "src": "sheets/r-dan-gio.png",
      "durationMs": 480,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Khối khí nhỏ thon như giọt nước, đuôi để lại các vòng nén thưa."
    },
    "r-luoi-gio": {
      "label": "Lưới Gió",
      "group": "Thuật riêng",
      "src": "sheets/r-luoi-gio.png",
      "durationMs": 530,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Các dải gió đan chéo thành mắt lưới, khe hở ở giữa từng mắt."
    },
    "r-luoi-bay": {
      "label": "Lưỡi Gió Én Bay",
      "group": "Thuật riêng",
      "src": "sheets/r-luoi-bay.png",
      "durationMs": 490,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Viền gió mỏng kéo dài theo cạnh nhẫn cụ và chẻ đôi như đuôi én."
    },
    "r-nanh-set": {
      "label": "Nanh Sét",
      "group": "Thuật riêng",
      "src": "sheets/r-nanh-set.png",
      "durationMs": 380,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Hai nhánh sét cong vào nhau như răng nanh, đầu nhọn gặp nhau trước đích."
    },
    "r-kim-set": {
      "label": "Kim Sét",
      "group": "Thuật riêng",
      "src": "sheets/r-kim-set.png",
      "durationMs": 350,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Các vệt điện thẳng mảnh như kim, đuôi gãy góc rất ngắn."
    },
    "r-dong-set": {
      "label": "Dòng Sét",
      "group": "Thuật riêng",
      "src": "sheets/r-dong-set.png",
      "durationMs": 480,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Mặt đất",
      "note": "Điện bò từ chân ra những nhánh gãy sát đất rồi co ngược về tâm."
    },
    "r-bon-cot-set": {
      "label": "Bốn Cột Sét",
      "group": "Thuật riêng",
      "src": "sheets/r-bon-cot-set.png",
      "durationMs": 620,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Bốn cột sáng ở các góc, tia ngang bắc cầu giữa các đỉnh cột."
    },
    "r-keo-dat": {
      "label": "Kéo Xuống Đất",
      "group": "Thuật riêng",
      "src": "sheets/r-keo-dat.png",
      "durationMs": 510,
      "loop": false,
      "anchor": [
        64,
        82
      ],
      "at": "Mặt đất",
      "note": "Ngón đất nhô lên sát cổ chân, khe nứt kéo đất vụn vào dưới chân."
    },
    "r-tuong-dat": {
      "label": "Tường Đất",
      "group": "Thuật riêng",
      "src": "sheets/r-tuong-dat.png",
      "durationMs": 590,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Mặt đất",
      "note": "Phiến đất thẳng đứng mọc nối nhau, mép trên lở vụn khi dựng xong."
    },
    "r-rong-dat-dan": {
      "label": "Đạn Rồng Đất",
      "group": "Thuật riêng",
      "src": "sheets/r-rong-dat-dan.png",
      "durationMs": 600,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Mõm rồng đất đùn viên bùn nặng có đuôi sỏi vụn và vệt bùn rơi."
    },
    "r-dam-lay": {
      "label": "Đầm Lầy",
      "group": "Thuật riêng",
      "src": "sheets/r-dam-lay.png",
      "durationMs": 870,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Mặt đất",
      "note": "Mặt bùn lõm ở tâm, bọt lớn vỡ theo các vòng xoáy hẹp dần."
    },
    "r-song-du": {
      "label": "Sóng Dữ",
      "group": "Thuật riêng",
      "src": "sheets/r-song-du.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Mép sóng cong về trước, mào bọt trắng đổ theo chiều cuộn."
    },
    "r-tuong-nuoc": {
      "label": "Tường Nước",
      "group": "Thuật riêng",
      "src": "sheets/r-tuong-nuoc.png",
      "durationMs": 830,
      "loop": true,
      "anchor": [
        64,
        101
      ],
      "at": "Mặt đất",
      "note": "Màn nước dựng dọc với luồng từ dưới dội lên và giọt chảy dọc hai cạnh."
    },
    "r-rong-nuoc": {
      "label": "Rồng Nước",
      "group": "Thuật riêng",
      "src": "sheets/r-rong-nuoc.png",
      "durationMs": 880,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Đầu sóng nhô sừng, thân rồng lượn qua những khúc nước trong rỗng."
    },
    "r-thac-lon": {
      "label": "Thác Lớn",
      "group": "Thuật riêng",
      "src": "sheets/r-thac-lon.png",
      "durationMs": 750,
      "loop": false,
      "anchor": [
        64,
        98
      ],
      "at": "Mặt đất",
      "note": "Cột nước rộng đổ thẳng xuống, chân thác tách thành hai lớp bọt lan ngang."
    },
    "r-ao-canh": {
      "label": "Ảo Cảnh Địa Ngục",
      "group": "Thuật riêng",
      "src": "sheets/r-ao-canh.png",
      "durationMs": 670,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Viền tối co thành răng cưa quanh mép bóng, dấu xoáy nhỏ đọng trên trán."
    },
    "r-canh-gia": {
      "label": "Cảnh Giả",
      "group": "Thuật riêng",
      "src": "sheets/r-canh-gia.png",
      "durationMs": 830,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Bóng cảnh lệch ngang theo lớp mỏng, chân ảnh lượn như hơi nóng."
    },
    "r-cay-troi": {
      "label": "Cây Trói",
      "group": "Thuật riêng",
      "src": "sheets/r-cay-troi.png",
      "durationMs": 800,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Rễ nổi từ hai bên chân, nhánh cây vươn lên khép quanh thân thành hình vòm."
    },
    "r-long-vu": {
      "label": "Lông Vũ Ru Ngủ",
      "group": "Thuật riêng",
      "src": "sheets/r-long-vu.png",
      "durationMs": 980,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trên đầu",
      "note": "Lông trắng chao nghiêng phía trên đầu, mỗi chiếc rơi theo một vòng cung."
    },
    "r-man-dem": {
      "label": "Màn Đêm",
      "group": "Thuật riêng",
      "src": "sheets/r-man-dem.png",
      "durationMs": 680,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Vệt đen như cánh màn khép từ hai bên đầu, chừa sáng ở đường viền mục tiêu."
    },
    "r-suong-mu": {
      "label": "Sương Mù",
      "group": "Thuật riêng",
      "src": "sheets/r-suong-mu.png",
      "durationMs": 1360,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Lớp sương thấp trôi ngang với các khoảng rỗng đan nhau, mỏng ở phần đầu."
    },
    "r-ban-tay-lanh": {
      "label": "Bàn Tay Lành",
      "group": "Thuật riêng",
      "src": "sheets/r-ban-tay-lanh.png",
      "durationMs": 820,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Vầng sáng lượn sát hai tay, những đốm mầm nhỏ dâng lên từ chỗ tiếp xúc."
    },
    "r-dao-chakra": {
      "label": "Dao Chakra",
      "group": "Thuật riêng",
      "src": "sheets/r-dao-chakra.png",
      "durationMs": 330,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Viền sáng mỏng ôm sát cạnh bàn tay như lưỡi dao, dừng gọn tại điểm chạm."
    },
    "r-rut-doc": {
      "label": "Rút Độc",
      "group": "Thuật riêng",
      "src": "sheets/r-rut-doc.png",
      "durationMs": 610,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Giọt sẫm bị kéo ra khỏi vết độc rồi tan trong bọt sáng của bàn tay."
    },
    "r-tram-ngay": {
      "label": "Dấu Trăm Ngày",
      "group": "Thuật riêng",
      "src": "sheets/r-tram-ngay.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        38
      ],
      "at": "Trán",
      "note": "Dấu hình thoi trên trán mở ra thành những nhánh sáng mảnh dọc hai bên mặt."
    },
    "r-cuon-phong": {
      "label": "Phong Vào Cuộn",
      "group": "Thuật riêng",
      "src": "sheets/r-cuon-phong.png",
      "durationMs": 790,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Mép cuộn giấy mở ngang, nét mực thu về dấu khóa tròn rồi cuộn lại."
    },
    "r-khoa-ngu-hanh": {
      "label": "Khóa Năm Ngón",
      "group": "Thuật riêng",
      "src": "sheets/r-khoa-ngu-hanh.png",
      "durationMs": 590,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Năm chấm đầu ngón sáng lần lượt rồi khép thành vòng nhỏ ở tâm ấn."
    },
    "r-bon-lua-tim": {
      "label": "Bốn Ngọn Lửa Tím",
      "group": "Thuật riêng",
      "src": "sheets/r-bon-lua-tim.png",
      "durationMs": 860,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Bốn góc bùng lửa tím, các cạnh đứng chụm thành màn chắn trong mờ."
    },
    "r-vong-tay": {
      "label": "Vòng Tay Đá",
      "group": "Thuật riêng",
      "src": "sheets/r-vong-tay.png",
      "durationMs": 430,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Cổ tay",
      "note": "Hai vành đá khuyết bật lên rồi khép quanh cổ tay bằng chốt vuông."
    },
    "r-phan-than-bong": {
      "label": "Phân Thân Bóng",
      "group": "Thuật riêng",
      "src": "sheets/r-phan-than-bong.png",
      "durationMs": 580,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Khói tách ngang để lộ bóng đặc có viền chân rõ, khác ảo ảnh mỏng của học viên."
    },
    "r-cau-xoay-he-hoa": {
      "label": "Cầu Xoáy Mang Hệ · Hỏa",
      "group": "Thuật riêng",
      "src": "sheets/r-cau-xoay-he-hoa.png",
      "durationMs": 780,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Hạt nhân xoay giữ ở giữa, viền ngoài có hình đặc trưng của hệ được dùng."
    },
    "r-cau-xoay-he-phong": {
      "label": "Cầu Xoáy Mang Hệ · Phong",
      "group": "Thuật riêng",
      "src": "sheets/r-cau-xoay-he-phong.png",
      "durationMs": 780,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Hạt nhân xoay giữ ở giữa, viền ngoài có hình đặc trưng của hệ được dùng."
    },
    "r-cau-xoay-he-loi": {
      "label": "Cầu Xoáy Mang Hệ · Lôi",
      "group": "Thuật riêng",
      "src": "sheets/r-cau-xoay-he-loi.png",
      "durationMs": 780,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Hạt nhân xoay giữ ở giữa, viền ngoài có hình đặc trưng của hệ được dùng."
    },
    "r-cau-xoay-he-tho": {
      "label": "Cầu Xoáy Mang Hệ · Thổ",
      "group": "Thuật riêng",
      "src": "sheets/r-cau-xoay-he-tho.png",
      "durationMs": 780,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Hạt nhân xoay giữ ở giữa, viền ngoài có hình đặc trưng của hệ được dùng."
    },
    "r-cau-xoay-he-thuy": {
      "label": "Cầu Xoáy Mang Hệ · Thủy",
      "group": "Thuật riêng",
      "src": "sheets/r-cau-xoay-he-thuy.png",
      "durationMs": 780,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Hạt nhân xoay giữ ở giữa, viền ngoài có hình đặc trưng của hệ được dùng."
    },
    "r-ky-lan": {
      "label": "Kỳ Lân Sấm",
      "group": "Thuật riêng",
      "src": "sheets/r-ky-lan.png",
      "durationMs": 510,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Nhánh điện đổ từ trên cao, cặp sừng sáng gãy góc chạm đất trước thân sét."
    },
    "r-don-doi": {
      "label": "Đòn Đôi",
      "group": "Thuật riêng",
      "src": "sheets/r-don-doi.png",
      "durationMs": 470,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Hai dải năng lượng song song bện vào nhau, để khe sáng ở giữa đến điểm chạm."
    },
    "r-nhu-quyen": {
      "label": "Nhu Quyền",
      "group": "Thuật riêng",
      "src": "sheets/r-nhu-quyen.png",
      "durationMs": 290,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Vệt ngắn tỏa từ đầu ngón, điểm chạm thu thành chấm sáng nhỏ thay vì tia nổ."
    },
    "r-hoi-thien": {
      "label": "Hồi Thiên",
      "group": "Thuật riêng",
      "src": "sheets/r-hoi-thien.png",
      "durationMs": 550,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Các vòng xoay ngang xếp tầng thành vòm bao quanh thân, bụi tản ở chân."
    },
    "r-sau-tu-chuong": {
      "label": "Sáu Mươi Tư Chưởng",
      "group": "Thuật riêng",
      "src": "sheets/r-sau-tu-chuong.png",
      "durationMs": 780,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Mặt đất",
      "note": "Mặt ấn nhiều cung chia đều dưới chân, dấu chưởng nối nhau thành từng cụm nhỏ."
    },
    "r-bong-troi": {
      "label": "Bóng Trói",
      "group": "Thuật riêng",
      "src": "sheets/r-bong-troi.png",
      "durationMs": 600,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Mặt đất",
      "note": "Dải bóng phẳng bò sát đất, đầu bóng mở rộng đúng đường viền chân mục tiêu."
    },
    "r-bong-bop": {
      "label": "Bóng Bóp Cổ",
      "group": "Thuật riêng",
      "src": "sheets/r-bong-bop.png",
      "durationMs": 640,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Các ngón tay bóng tối tách khỏi mặt đất và co dần ở hai bên vai."
    },
    "r-bong-khau": {
      "label": "Bóng Khâu",
      "group": "Thuật riêng",
      "src": "sheets/r-bong-khau.png",
      "durationMs": 570,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Kim bóng đan lên từ nhiều điểm dưới đất, để lại những đường chỉ mảnh bắt chéo."
    },
    "r-phinh-to": {
      "label": "Phình To",
      "group": "Thuật riêng",
      "src": "sheets/r-phinh-to.png",
      "durationMs": 670,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Viền thân nở lần lượt từ bụng ra vai và tay, làn hơi nhẹ thoát quanh thắt lưng."
    },
    "r-xe-lan": {
      "label": "Bánh Xe Thịt",
      "group": "Thuật riêng",
      "src": "sheets/r-xe-lan.png",
      "durationMs": 470,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Đường xoắn ốc bám quanh khối lăn tròn, hạt đất bật ra ở mép chạm nền."
    },
    "r-canh-buom": {
      "label": "Đấm Cánh Bướm",
      "group": "Thuật riêng",
      "src": "sheets/r-canh-buom.png",
      "durationMs": 610,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Hai cánh sáng mở sau lưng, vảy cánh tụ về nắm đấm rồi bung ra khi chạm."
    },
    "r-nanh-xoay": {
      "label": "Nanh Xoáy",
      "group": "Thuật riêng",
      "src": "sheets/r-nanh-xoay.png",
      "durationMs": 470,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Mũi xoáy hình nón có rãnh chéo giống nanh, phía sau rải hạt đất thành vệt."
    },
    "r-nguoi-cho": {
      "label": "Người Chó Đổi Dạng",
      "group": "Thuật riêng",
      "src": "sheets/r-nguoi-cho.png",
      "durationMs": 600,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Khói tách thành hai dáng song hành, vài dấu chân thú thoáng hiện trong làn khói."
    },
    "r-soi-hai-dau": {
      "label": "Sói Hai Đầu",
      "group": "Thuật riêng",
      "src": "sheets/r-soi-hai-dau.png",
      "durationMs": 630,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Hai mõm sói cách nhau một khe nhỏ dẫn đầu hai vệt xoắn chung trục."
    },
    "r-chuyen-tam": {
      "label": "Chuyển Tâm",
      "group": "Thuật riêng",
      "src": "sheets/r-chuyen-tam.png",
      "durationMs": 520,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Một vòng mảnh rời hai tay và thu thành một chấm đúng giữa trán mục tiêu."
    },
    "r-loan-tam": {
      "label": "Loạn Tâm",
      "group": "Thuật riêng",
      "src": "sheets/r-loan-tam.png",
      "durationMs": 670,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Đầu mục tiêu",
      "note": "Ba vòng méo lệch tâm đảo chiều quanh đầu, mảnh nhỏ tách ra như gương nứt."
    },
    "r-truyen-tam": {
      "label": "Nối Tâm Cả Đội",
      "group": "Thuật riêng",
      "src": "sheets/r-truyen-tam.png",
      "durationMs": 870,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Hai bên thái dương",
      "note": "Các điểm sáng nhỏ sát thái dương nối bằng nét đứt, từng gợn chạy dọc đường nối."
    },
    "r-dan-bo": {
      "label": "Đàn Bọ Hút",
      "group": "Thuật riêng",
      "src": "sheets/r-dan-bo.png",
      "durationMs": 800,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Hạt đen có cánh kéo thành dải dày ở đầu, khép thành vòng nhỏ tại điểm bám."
    },
    "r-tuong-bo": {
      "label": "Phân Thân Bọ",
      "group": "Thuật riêng",
      "src": "sheets/r-tuong-bo.png",
      "durationMs": 750,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Bóng người kết từ đàn bọ, viền tay và vai tách thành các chấm bay khi tan."
    },
    "r-quan-tai-cat": {
      "label": "Quan Tài Cát",
      "group": "Thuật riêng",
      "src": "sheets/r-quan-tai-cat.png",
      "durationMs": 760,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Những dải cát bản rộng khép chồng như lớp vải, trên đỉnh còn khe hẹp."
    },
    "r-mo-cat": {
      "label": "Thác Cát Chôn Vùi",
      "group": "Thuật riêng",
      "src": "sheets/r-mo-cat.png",
      "durationMs": 660,
      "loop": false,
      "anchor": [
        64,
        98
      ],
      "at": "Mặt đất",
      "note": "Tầng cát dày tràn xuống như thác, gợn cát lăn theo mép vùi."
    },
    "r-roi-qua": {
      "label": "Rối Quạ",
      "group": "Thuật riêng",
      "src": "sheets/r-roi-qua.png",
      "durationMs": 430,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Đầu rối hình mỏ nhọn phóng kim, sợi điều khiển mảnh giật ngược về sau."
    },
    "r-roi-kien": {
      "label": "Rối Bụng Rỗng",
      "group": "Thuật riêng",
      "src": "sheets/r-roi-kien.png",
      "durationMs": 550,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Hai nửa vỏ rối mở như cánh cửa, khớp gỗ khóa lại quanh khoảng trống giữa bụng."
    },
    "r-tram-roi": {
      "label": "Trăm Con Rối",
      "group": "Thuật riêng",
      "src": "sheets/r-tram-roi.png",
      "durationMs": 1120,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Cụm bóng khớp gỗ lơ lửng thành nhiều hàng, dây điều khiển xòe như nan quạt."
    },
    "r-quat-bao": {
      "label": "Quạt Lưỡi Hái",
      "group": "Thuật riêng",
      "src": "sheets/r-quat-bao.png",
      "durationMs": 530,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Cung gió có rìa hình lưỡi hái xòe từ nếp quạt, ngọn cong rõ một phía."
    },
    "r-chon-gio": {
      "label": "Chồn Gió",
      "group": "Thuật riêng",
      "src": "sheets/r-chon-gio.png",
      "durationMs": 550,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Bóng chồn nhỏ chạy theo đỉnh sóng khí, đuôi quét thành đường móc ngược."
    },
    "r-quat-lon": {
      "label": "Bão Lưỡi Hái Lớn",
      "group": "Thuật riêng",
      "src": "sheets/r-quat-lon.png",
      "durationMs": 770,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Nhiều tầng lưỡi hái xoay rộng, bụi ở chân quạt kéo thành vòng xoắn dựng."
    },
    "r-hoa-nuoc": {
      "label": "Hóa Nước",
      "group": "Thuật riêng",
      "src": "sheets/r-hoa-nuoc.png",
      "durationMs": 640,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Viền người chảy thành giọt từ vai xuống rồi nhập lại ở gợn nước bên kia."
    },
    "r-tay-nuoc": {
      "label": "Cánh Tay Nước",
      "group": "Thuật riêng",
      "src": "sheets/r-tay-nuoc.png",
      "durationMs": 410,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Khối nước phồng quanh cẳng tay thành nắm đấm, vỡ thành bọt ở các khớp ngón."
    },
    "r-sung-nuoc": {
      "label": "Súng Nước",
      "group": "Thuật riêng",
      "src": "sheets/r-sung-nuoc.png",
      "durationMs": 320,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Tia thẳng nhỏ lóe ở đầu ngón, lõi nước đặc với vòng bọt tách dọc đường."
    },
    "r-rong-bang": {
      "label": "Giáo Băng Khổng Lồ",
      "group": "Thuật riêng",
      "src": "sheets/r-rong-bang.png",
      "durationMs": 610,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Mũi giáo băng trong có cạnh phẳng và vết rạn dọc, mảnh băng vụn rơi ở đuôi."
    },
    "r-dieu-lieu": {
      "label": "Điệu Vũ Cây Liễu",
      "group": "Thuật riêng",
      "src": "sheets/r-dieu-lieu.png",
      "durationMs": 510,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Nhiều đường xương trắng mảnh cong rủ xuống như cành liễu theo nhịp xoay ngắn."
    },
    "r-dieu-tra-mi": {
      "label": "Điệu Vũ Hoa Trà",
      "group": "Thuật riêng",
      "src": "sheets/r-dieu-tra-mi.png",
      "durationMs": 560,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Vệt xương dày quét thành cánh hoa trà đồng tâm quanh tay cầm."
    },
    "r-rung-xuong": {
      "label": "Rừng Xương",
      "group": "Thuật riêng",
      "src": "sheets/r-rung-xuong.png",
      "durationMs": 620,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Mặt đất",
      "note": "Mũi xương cong trồi lệch cao thấp quanh chân, gốc nhọn xen lỗ rỗng."
    },
    "r-don-kim": {
      "label": "Đòn Kìm",
      "group": "Thuật riêng",
      "src": "sheets/r-don-kim.png",
      "durationMs": 440,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Hai đường cong ép từ hai phía như gọng kìm, tâm vệt dồn thành một nêm hẹp."
    },
    "r-vat-sam": {
      "label": "Vật Sấm",
      "group": "Thuật riêng",
      "src": "sheets/r-vat-sam.png",
      "durationMs": 570,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Đường vật vòng qua vai kết thúc ở mặt đất, tia điện gãy vụn quanh vết nện."
    },
    "r-mat-me": {
      "label": "Mắt Mê Hoặc",
      "group": "Thuật riêng",
      "src": "sheets/r-mat-me.png",
      "durationMs": 940,
      "loop": true,
      "anchor": [
        64,
        64
      ],
      "at": "Tầm mắt",
      "note": "Hai nét mí khép mở quanh con ngươi có gợn sóng đỏ, bóng mắt nhòa dần ra rìa."
    },
    "r-nuoc-do": {
      "label": "Roi Nước Đỏ",
      "group": "Thuật riêng",
      "src": "sheets/r-nuoc-do.png",
      "durationMs": 500,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Dải roi nước sẫm quất chữ S, giọt đỏ tách riêng ở đầu roi."
    },
    "r-rong-do": {
      "label": "Rồng Nước Đỏ",
      "group": "Thuật riêng",
      "src": "sheets/r-rong-do.png",
      "durationMs": 930,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Đầu rồng vươn khỏi xoáy nước đỏ, thân cuộn khép và chìm vào tâm."
    },
    "r-trang-khuyet": {
      "label": "Chém Trăng Lưỡi Liềm",
      "group": "Thuật riêng",
      "src": "sheets/r-trang-khuyet.png",
      "durationMs": 370,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Một nét kiếm lưỡi liềm mảnh ở đầu, dày ở bụng, mũi cuối hướng lên."
    },
    "r-chem-doi": {
      "label": "Chém Ngược Trước Sau",
      "group": "Thuật riêng",
      "src": "sheets/r-chem-doi.png",
      "durationMs": 480,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm bàn tay",
      "note": "Hai cung kiếm quay lưng nhau, vệt trước và vệt sau bắt chéo ở chuôi."
    },
    "r-kiem-set": {
      "label": "Kiếm Lửa Mây",
      "group": "Thuật riêng",
      "src": "sheets/r-kiem-set.png",
      "durationMs": 470,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Phía trước, lật theo hướng ra đòn",
      "note": "Lưỡi lửa bám theo cạnh kiếm, mảng mây tro cuộn dọc vệt chém thẳng."
    },
    "r-mat-dinh": {
      "label": "Mật Dính",
      "group": "Thuật riêng",
      "src": "sheets/r-mat-dinh.png",
      "durationMs": 660,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Dây mật óng kéo dài giữa các giọt hình lục giác, sợi đứt co về hai đầu."
    },
    "r-phan-than-sap": {
      "label": "Phân Thân Sáp Ong",
      "group": "Thuật riêng",
      "src": "sheets/r-phan-than-sap.png",
      "durationMs": 770,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm người dùng",
      "note": "Từng mảng sáp ghép thành dáng người, gót và khuỷu tay chảy xuống thành giọt đặc."
    },
    "r-nghin-ngoi": {
      "label": "Nghìn Ngòi Ong",
      "group": "Thuật riêng",
      "src": "sheets/r-nghin-ngoi.png",
      "durationMs": 580,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Chùm ngòi nhỏ bện thành hình tổ ong rồi tỏa ra, mép đàn còn vệt cánh ngắn."
    },
    "r-chim-dat": {
      "label": "Chim Đất Sét",
      "group": "Thuật riêng",
      "src": "sheets/r-chim-dat.png",
      "durationMs": 480,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm vật bay",
      "note": "Chim đất sét gập cánh áp sát thân khi lao đi, đuôi để vụn đất trắng."
    },
    "r-nhen-no": {
      "label": "Nhện Đất Sét",
      "group": "Thuật riêng",
      "src": "sheets/r-nhen-no.png",
      "durationMs": 580,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Mặt đất",
      "note": "Các bóng nhện xòe chân trên nền, giữa bụng nứt sáng trước khi nổ."
    },
    "r-rong-dat": {
      "label": "Rồng Đất Sét",
      "group": "Thuật riêng",
      "src": "sheets/r-rong-dat.png",
      "durationMs": 780,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Thân rồng đất cuộn hình vòng cung lớn, ánh lửa thoát dọc các khớp vảy đất."
    },
    "r-da-nhe": {
      "label": "Đá Nhẹ Như Lông",
      "group": "Thuật riêng",
      "src": "sheets/r-da-nhe.png",
      "durationMs": 670,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Mắt cá",
      "note": "Mảnh đá mỏng bồng lên như lông, đường bụi cong ngược từ mắt cá."
    },
    "r-da-nang": {
      "label": "Đá Nặng Như Núi",
      "group": "Thuật riêng",
      "src": "sheets/r-da-nang.png",
      "durationMs": 520,
      "loop": false,
      "anchor": [
        64,
        99
      ],
      "at": "Mặt đất",
      "note": "Khối đá vuông ép xuống theo nắm đấm, nền lún thành các bậc nứt đồng tâm."
    },
    "r-khoi-tran": {
      "label": "Khối Bụi Tan Rã",
      "group": "Thuật riêng",
      "src": "sheets/r-khoi-tran.png",
      "durationMs": 580,
      "loop": false,
      "anchor": [
        64,
        64
      ],
      "at": "Tâm mục tiêu",
      "note": "Khối sáng hình hộp có các cạnh mảnh, lõi chấm nhỏ vỡ thành bụi vuông ở điểm chạm."
    }
  }
};
