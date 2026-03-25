import axios from "axios";
import styles from "./App.module.css";
import { useEffect, useState } from "react";

function App() {
  //검색어는 제목으로 없으면 모든것
  //정렬 : 기본은 작성순, 난이도 오름차순, 난이도 내림차순, 수강인원 오름차순, 수강인원 내림차순
  //검색옵션 : 카테고리, 난이도 별 조회
  const [list, setList] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [category, setCategory] = useState(0);
  const [level, setLevel] = useState(0);
  const [order, setOrder] = useState(1);
  useEffect(() => {
    axios
      .get(
        `${import.meta.env.VITE_BACKSERVER}/subjects?keyword=${keyword}&category=${category}&level=${level}&order=${order}`,
      )
      .then((res) => {
        console.log(res);
        setList(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [keyword, category, level, order]);
  return (
    <div className={styles.wrap}>
      <Header />
      <main className={styles.content}>
        <div className={styles.option_wrap}>
          <h3>검색옵션</h3>
          <form
            className={styles.search_box}
            onSubmit={(e) => {
              e.preventDefault();
              setKeyword(searchKeyword);
            }}
          >
            <h4 className={styles.filter_title}>강의명 검색</h4>
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => {
                setSearchKeyword(e.target.value);
              }}
              placeholder="강의명 입력"
            />
            <button type="submit">검색</button>
          </form>
          <div className={styles.divider}></div>
          <div className={styles.option_filter}>
            <h4 className={styles.filter_title}>강의 카테고리</h4>
            <div>
              <div
                className={
                  category === 0 ? styles.active_option : styles.option
                }
                onClick={() => {
                  setCategory(0);
                }}
              >
                전체
              </div>
              <div
                className={
                  category === 1 ? styles.active_option : styles.option
                }
                onClick={() => {
                  setCategory(1);
                }}
              >
                백엔드
              </div>
              <div
                className={
                  category === 2 ? styles.active_option : styles.option
                }
                onClick={() => {
                  setCategory(2);
                }}
              >
                프론트엔드
              </div>
              <div
                className={
                  category === 3 ? styles.active_option : styles.option
                }
                onClick={() => {
                  setCategory(3);
                }}
              >
                DB
              </div>
            </div>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.option_filter}>
            <h4 className={styles.filter_title}>난이도 선택</h4>
            <div>
              <div
                className={level === 0 ? styles.active_option : styles.option}
                onClick={() => {
                  setLevel(0);
                }}
              >
                전체
              </div>
              <div
                className={level === 1 ? styles.active_option : styles.option}
                onClick={() => {
                  setLevel(1);
                }}
              >
                초급
              </div>
              <div
                className={level === 2 ? styles.active_option : styles.option}
                onClick={() => {
                  setLevel(2);
                }}
              >
                중급
              </div>
              <div
                className={level === 3 ? styles.active_option : styles.option}
                onClick={() => {
                  setLevel(3);
                }}
              >
                고급
              </div>
            </div>
          </div>
        </div>
        <div className={styles.subject_content_wrap}>
          <div className={styles.order_wrap}>
            <select
              value={order}
              onChange={(e) => {
                setOrder(e.target.value);
              }}
            >
              <option value={1}>작성순</option>
              <option value={2}>높은 난이도 순</option>
              <option value={3}>낮은 난이도 순</option>
              <option value={4}>수강인원 많은 순</option>
              <option value={5}>수강인원 적은 순</option>
            </select>
          </div>

          {list && (
            <div className={styles.subject_list_wrap}>
              {list.length === 0 ? (
                <div className={styles.not_found}>
                  <p>조회 결과가 없습니다.</p>
                </div>
              ) : (
                <ul>
                  {list.map((item) => {
                    return (
                      <li key={"data-" + item.subjectNo}>
                        <p className={styles.subject_title}>
                          {item.subjectTitle}
                        </p>
                        <p className={styles.subject_category}>
                          분류 :{" "}
                          {item.subjectCategory === 1
                            ? "백엔드"
                            : item.subjectCategory === 2
                              ? "프론트엔드"
                              : item.subjectCategory === 3 && "DB"}
                        </p>
                        <p className={styles.subject_level}>
                          난이도 :{" "}
                          {item.subjectLevel === 1
                            ? "초급"
                            : item.subjectLevel === 2
                              ? "중급"
                              : item.subjectLevel === 3 && "고급"}
                        </p>
                        <p className={styles.subject_instructor}>
                          강사 : {item.subjectInstructor}
                        </p>
                        <p className={styles.subject_count}>
                          수강 인원 : {item.subjectCount}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
const Header = () => {
  return (
    <header className={styles.header}>
      <h1>강의 목록</h1>
    </header>
  );
};
export default App;
