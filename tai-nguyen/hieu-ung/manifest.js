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
    }
  }
};
